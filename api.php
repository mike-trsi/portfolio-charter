<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

error_reporting(E_ALL);
ini_set('display_errors', 1);

class YahooFinanceAPI {
    private $baseUrl = 'https://query1.finance.yahoo.com/v8/finance/chart/';
    private $maxRetries = 3;
    private $retryDelay = 1; // seconds

    public function fetchStockData($symbols) {
        $results = [];
        
        foreach ($symbols as $symbolData) {
            $symbol = $symbolData['symbol'];
            $fallbacks = $symbolData['fallbacks'] ?? [];
            $startDate = $symbolData['start_date'] ?? null;
            
            $candidates = array_merge([$symbol], $fallbacks);
            $stockData = null;
            $usedSymbol = null;
            
            foreach ($candidates as $candidate) {
                try {
                    $data = $this->fetchSymbol($candidate, $startDate);
                    if ($data) {
                        $stockData = $data;
                        $usedSymbol = $candidate;
                        break;
                    }
                } catch (Exception $e) {
                    error_log("Failed to fetch $candidate: " . $e->getMessage());
                    continue;
                }
            }
            
            if ($stockData) {
                // Get current price
                $currentPrice = $this->getCurrentPrice($stockData);
                
                // Get historical data
                $historical = $this->getHistoricalData($stockData);
                
                // Get currency conversion if needed
                $fxRate = $this->getFxRate($usedSymbol);
                
                $results[$symbol] = [
                    'used_symbol' => $usedSymbol,
                    'current_price' => $currentPrice,
                    'historical' => $historical,
                    'fx_rate' => $fxRate,
                    'currency' => $this->guessCurrency($usedSymbol)
                ];
            } else {
                $results[$symbol] = null;
            }
        }
        
        return $results;
    }
    
    private function fetchSymbol($symbol, $startDate = null) {
        $url = $this->baseUrl . urlencode($symbol);
        
        // Add date range if provided
        if ($startDate) {
            $startTimestamp = strtotime($startDate);
            $endTimestamp = time();
            $url .= "?period1={$startTimestamp}&period2={$endTimestamp}&interval=1d";
        } else {
            // Default to 6 months of data
            $startTimestamp = strtotime('-6 months');
            $endTimestamp = time();
            $url .= "?period1={$startTimestamp}&period2={$endTimestamp}&interval=1d";
        }
        
        for ($i = 0; $i < $this->maxRetries; $i++) {
            $context = stream_context_create([
                'http' => [
                    'timeout' => 10,
                    'user_agent' => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
                ]
            ]);
            
            $response = @file_get_contents($url, false, $context);
            
            if ($response !== false) {
                $data = json_decode($response, true);
                
                if (isset($data['chart']['result'][0])) {
                    return $data['chart']['result'][0];
                }
            }
            
            if ($i < $this->maxRetries - 1) {
                sleep($this->retryDelay);
            }
        }
        
        return null;
    }
    
    private function getCurrentPrice($data) {
        $meta = $data['meta'] ?? [];
        
        // Try regularMarketPrice first
        if (isset($meta['regularMarketPrice'])) {
            return (float) $meta['regularMarketPrice'];
        }
        
        // Fallback to previous close
        if (isset($meta['previousClose'])) {
            return (float) $meta['previousClose'];
        }
        
        // Last resort: use last close price from indicators
        $indicators = $data['indicators'] ?? [];
        $quote = $indicators['quote'][0] ?? [];
        $close = $quote['close'] ?? [];
        
        if (!empty($close)) {
            // Get last non-null close price
            for ($i = count($close) - 1; $i >= 0; $i--) {
                if ($close[$i] !== null) {
                    return (float) $close[$i];
                }
            }
        }
        
        return null;
    }
    
    private function getHistoricalData($data) {
        $timestamps = $data['timestamp'] ?? [];
        $indicators = $data['indicators'] ?? [];
        $quote = $indicators['quote'][0] ?? [];
        $close = $quote['close'] ?? [];
        
        $historical = [];
        
        for ($i = 0; $i < count($timestamps); $i++) {
            if (isset($close[$i]) && $close[$i] !== null) {
                $historical[] = [
                    'date' => date('Y-m-d', $timestamps[$i]),
                    'price' => (float) $close[$i]
                ];
            }
        }
        
        return $historical;
    }
    
    private function getFxRate($symbol) {
        // If it's a USD symbol, get EUR/USD rate
        if (!$this->isEurSymbol($symbol)) {
            try {
                $eurusdData = $this->fetchSymbol('EURUSD=X');
                if ($eurusdData) {
                    $eurusd = $this->getCurrentPrice($eurusdData);
                    if ($eurusd) {
                        return 1.0 / $eurusd; // Convert EUR/USD to USD/EUR multiplier
                    }
                }
            } catch (Exception $e) {
                error_log("Failed to fetch EUR/USD rate: " . $e->getMessage());
            }
        }
        
        return 1.0; // Default rate for EUR or if conversion fails
    }
    
    private function isEurSymbol($symbol) {
        $eurSuffixes = ['.DE', '.PA', '.AS', '.MI', '.SW', '.IR', '.VI', '.F', '.BE', '.HA', '.TG'];
        
        foreach ($eurSuffixes as $suffix) {
            if (strpos($symbol, $suffix) !== false) {
                return true;
            }
        }
        
        return false;
    }
    
    private function guessCurrency($symbol) {
        return $this->isEurSymbol($symbol) ? 'EUR' : 'USD';
    }
}

// Main API endpoint
try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Only POST requests are allowed');
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['symbols']) || !is_array($input['symbols'])) {
        throw new Exception('Invalid input: symbols array required');
    }
    
    $api = new YahooFinanceAPI();
    $results = $api->fetchStockData($input['symbols']);
    
    echo json_encode([
        'success' => true,
        'data' => $results,
        'timestamp' => time()
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage(),
        'timestamp' => time()
    ]);
}
?>