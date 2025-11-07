# Portfolio Charter - Web Version

A modern web-based portfolio analysis tool that displays ETF and stock performance with Austrian capital gains tax (KESt) calculations.

## Features

- 📊 **Real-time Portfolio Analysis** - Fetches current prices from Yahoo Finance
- 💰 **Austrian Tax Calculation** - Automatically calculates KESt (27.5%) on taxable gains
- 📈 **Interactive Charts** - Multiple Chart.js visualizations displayed simultaneously:
  - Portfolio allocation (doughnut chart)
  - Performance overview (bar chart)
  - Historical price trends (line chart)
- 📱 **Responsive Design** - Built with Tailwind CSS for mobile and desktop
- 🎯 **One-Page Dashboard** - All information visible at once

## Files

- `index.html` - Main HTML page with Tailwind CSS styling
- `portfolio.js` - JavaScript for calculations, API calls, and chart rendering
- `api.php` - PHP backend for fetching Yahoo Finance data

## Requirements

### Server Requirements
- PHP 7.4+ with:
  - `allow_url_fopen` enabled (for Yahoo Finance API calls)
  - JSON extension
- Web server (Apache, Nginx, or PHP built-in server)

### Browser Requirements
- Modern browser with JavaScript enabled
- Internet connection (for CDN resources: Tailwind CSS, Chart.js)

## Setup Instructions

### Option 1: PHP Built-in Server (Development)

The easiest way to run this locally:

```bash
# Navigate to the project directory
cd portfolio-charter

# Start PHP built-in server
php -S localhost:8000
```

Then open your browser to: http://localhost:8000

### Option 2: Apache/Nginx (Production)

1. Copy all files to your web server's document root
2. Ensure PHP is configured and working
3. Make sure `allow_url_fopen` is enabled in php.ini
4. Access via your domain/subdomain

### Option 3: Using MAMP/XAMPP

1. Copy the project folder to your MAMP/XAMPP htdocs directory
2. Start Apache and PHP
3. Navigate to http://localhost/portfolio-charter

## Configuration

### Managing Portfolio Positions

The easiest way to configure your portfolio is through the **Settings UI**:

1. Click the settings icon (⚙️) in the top-right corner
2. Use the interface to add, edit, or remove positions
3. All changes are automatically saved to your browser's localStorage
4. Click "Speichern & Aktualisieren" / "Save & Update" to apply changes

**Data Storage**: All portfolio data is stored locally in your browser's localStorage. This means:
- Your data persists between sessions
- No data is sent to any server (except Yahoo Finance for stock prices)
- Clear browser data will reset your portfolio
- Export your data regularly as backup

### Portfolio Data Structure

If you prefer to edit the code directly, the default portfolio structure in `portfolio.js` is:

```javascript
const DEFAULT_PORTFOLIO = [
    {
        name: "Your Fund Name (ISIN)",
        symbol: "TICKER.DE",              // Primary Yahoo Finance symbol
        currency: "EUR",                  // Position currency (EUR, USD, GBP, CHF)
        fallbacks: ["TICKER.PA"],         // Alternative symbols if primary fails
        qty: 100,                         // Number of shares
        buy_date: "2025-01-15",          // Purchase date (YYYY-MM-DD)
        buy_price_eur: 50.00,            // Purchase price per share
        age_per_share_eur: 0.00,         // AGE adjustment (for ETFs)
        is_etf: true                     // true for ETFs, false for stocks
    }
    // Add more positions...
];
```

**Note**: The actual portfolio used by the application is loaded from localStorage and falls back to DEFAULT_PORTFOLIO if no saved data exists.

### Tax Rate Configuration

The tax rate can be configured in the Settings UI under "Steuersatz (%)" / "Tax Rate (%)".

Default rates:
- Austria: 27.5%
- Germany: 26.375%
- Other countries: Configure as needed

## How It Works

1. **Data Fetching**: JavaScript calls `api.php` with portfolio symbols
2. **PHP Backend**: Fetches data from Yahoo Finance with fallback support
3. **Currency Conversion**: Automatically converts USD prices to EUR
4. **Tax Calculation**: Applies Austrian KESt rules with AGE adjustments
5. **Visualization**: Renders all charts and tables simultaneously
6. **Real-time Updates**: Shows current prices and calculates performance

## Features Explained

### Summary Cards
Shows at-a-glance metrics:
- Total current value
- Total invested amount
- Unrealized gains
- Estimated tax on sale

### Portfolio Allocation Chart
Doughnut chart showing percentage distribution of your portfolio by value.

### Performance Overview
Bar chart displaying percentage gain/loss for each position.

### Historical Performance
Line chart tracking the price history of all positions over time.

### Detailed Table
Complete breakdown including:
- Position name and symbol
- Quantity and prices
- Current value
- Gain/loss (absolute and percentage)
- Tax liability

## Troubleshooting

### "Error loading data" message

**Possible causes:**
1. PHP server not running
2. `allow_url_fopen` disabled in php.ini
3. Yahoo Finance API temporarily unavailable
4. Network/firewall blocking requests

**Solutions:**
- Check browser console (F12) for detailed errors
- Verify PHP server is running: `php -v`
- Check php.ini: `allow_url_fopen = On`
- Try again later if Yahoo Finance is down

### Charts not displaying

**Possible causes:**
1. No internet connection (CDN blocked)
2. JavaScript error in browser console

**Solutions:**
- Check browser console for errors
- Verify CDN access to cdn.jsdelivr.net and cdn.tailwindcss.com

### Incorrect prices or currency

**Possible causes:**
1. Wrong symbol used
2. Currency conversion failed

**Solutions:**
- Verify symbol on Yahoo Finance website
- Add fallback symbols in portfolio configuration
- Check browser console for warnings

## Security Notes

- The PHP API allows CORS from any origin (`Access-Control-Allow-Origin: *`)
- For production use, restrict CORS to your specific domain
- No sensitive data is stored server-side
- All calculations happen client-side after data fetch

## Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Initial load: 2-5 seconds (depending on number of symbols)
- Data is fetched fresh on each page load
- Consider adding caching for production use

## Future Enhancements

Potential improvements:
- Export to PDF/Excel formats
- Historical performance comparison between different time periods
- Multiple portfolio support (switch between different portfolios)
- Dark mode toggle
- Automatic refresh at configurable intervals
- Cloud backup/sync option

## Support

For issues with:
- Yahoo Finance data: Check symbol validity on finance.yahoo.com
- PHP configuration: Check server error logs
- Chart display: Check browser console (F12)

## License

This is a personal portfolio tool. Use at your own risk.