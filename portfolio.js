// Default Portfolio Configuration (Sample Data)
const DEFAULT_PORTFOLIO = [
    {
        name: "SPDR MSCI World",
        symbol: "SPYI.DE",
        fallbacks: ["SPYI.AS", "SPYI.PA"],
        qty: 120,
        buy_date: "2023-10-23",
        buy_price_eur: 167.5,
        currency: "EUR",
        age_per_share_eur: 3.21,
        is_etf: true
    },
    {
        name: "Amundi Core STOXX Europe 600",
        symbol: "MEUD.DE",
        fallbacks: ["MEUD.PA", "CEU.PA", "C600.AS", "C600.DE"],
        qty: 35,
        buy_date: "2025-01-27",
        buy_price_eur: 252.20,
        currency: "EUR",
        age_per_share_eur: 0.00,
        is_etf: true
    },
    {
        name: "Apple",
        symbol: "AAPL",
        fallbacks: ["AAPL.VI"],
        qty: 10,
        buy_date: "2024-06-03",
        buy_price_eur: 199.33,
        currency: "USD",
        age_per_share_eur: 0.00,
        is_etf: false
    },
    {
        name: "Tesla",
        symbol: "TSLA",
        fallbacks: ["TL0.DE"],
        qty: 30,
        buy_date: "2023-09-01",
        buy_price_eur: 244.40,
        currency: "USD",
        age_per_share_eur: 0.00,
        is_etf: false
    }
];

// Default Austrian capital gains tax
const DEFAULT_TAX_RATE = 27.5;

// Current tax rate (loaded from localStorage or default)
let taxRate = DEFAULT_TAX_RATE;

// Current portfolio (loaded from localStorage or default)
let PORTFOLIO = [];

// Current language (default: DE)
let currentLang = 'de';

// Translations
const translations = {
    de: {
        'subtitle': 'ETF & Aktien Analyse mit KESt-Berechnung',
        'loading': 'Lade Kursdaten...',
        'error-loading': 'Fehler beim Laden der Daten',
        'settings-title': 'Portfolio Einstellungen',
        'btn-cancel': 'Abbrechen',
        'btn-preview': 'Aktualisieren',
        'btn-save': 'Speichern & Aktualisieren',
        'btn-download-csv': 'CSV Download',
        'total-value': 'Gesamtwert',
        'current-market-value': 'Aktueller Marktwert',
        'invested': 'Investiert',
        'originally-invested': 'Ursprünglich investiert',
        'unrealized-gain': 'Unrealisierter Gewinn',
        'tax-on-sale': 'KESt bei Verkauf',
        'tax-description': '27,5% auf steuerpfl. Gewinn',
        'portfolio-allocation': 'Portfolio Allocation',
        'performance-overview': 'Performance Übersicht',
        'historical-chart': 'Kursverlauf Portfolio',
        'detail-analysis': 'Detailanalyse',
        'table-name': 'Name',
        'table-symbol': 'Symbol',
        'table-qty': 'Stück',
        'table-buy-price': 'Einstand',
        'table-current': 'Aktuell',
        'table-value-today': 'Wert heute',
        'table-gain': 'Gewinn',
        'table-gain-pct': '% Gewinn',
        'table-tax': 'Steuer',
        'last-updated': 'Zuletzt aktualisiert:',
        'data-source': 'Daten von Yahoo Finance',
        'footer-tax': 'Steuer',
        'global-settings': 'Globale Einstellungen',
        'tax-rate-label': 'Steuersatz (%)',
        'tax-rate-help': 'Österreich: 27,5% / Deutschland: 26,375%',
        'positions-title': 'Positionen',
        'position': 'Position',
        'field-name': 'Name',
        'field-symbol': 'Symbol',
        'field-currency': 'Währung',
        'field-fallbacks': 'Fallback Symbols (kommagetrennt)',
        'field-qty': 'Anzahl',
        'field-buy-date': 'Kaufdatum',
        'field-buy-price': 'Kaufpreis',
        'field-age': 'AGE pro Aktie',
        'field-type': 'Typ',
        'type-etf': 'ETF',
        'type-stock': 'Aktie',
        'btn-add-position': 'Position hinzufügen',
        'confirm-delete': 'Möchten Sie diese Position wirklich löschen?',
        'range-all': 'Gesamt',
        'range-10y': '10 Jahre',
        'range-5y': '5 Jahre',
        'range-1y': '1 Jahr',
        'range-ytd': 'YTD',
        'range-1m': '1 Monat',
        'range-1w': '1 Woche',
        'positions-in': 'Positionen in'
    },
    en: {
        'subtitle': 'ETF & Stock Analysis with Capital Gains Tax',
        'loading': 'Loading market data...',
        'error-loading': 'Error loading data',
        'settings-title': 'Portfolio Settings',
        'btn-cancel': 'Cancel',
        'btn-preview': 'Update',
        'btn-save': 'Save & Update',
        'btn-download-csv': 'CSV Download',
        'total-value': 'Total Value',
        'current-market-value': 'Current Market Value',
        'invested': 'Invested',
        'originally-invested': 'Originally Invested',
        'unrealized-gain': 'Unrealized Gain',
        'tax-on-sale': 'Tax on Sale',
        'tax-description': '27.5% on taxable gain',
        'portfolio-allocation': 'Portfolio Allocation',
        'performance-overview': 'Performance Overview',
        'historical-chart': 'Portfolio Price History',
        'detail-analysis': 'Detailed Analysis',
        'table-name': 'Name',
        'table-symbol': 'Symbol',
        'table-qty': 'Quantity',
        'table-buy-price': 'Buy Price',
        'table-current': 'Current',
        'table-value-today': 'Value Today',
        'table-gain': 'Gain',
        'table-gain-pct': '% Gain',
        'table-tax': 'Tax',
        'last-updated': 'Last updated:',
        'data-source': 'Data from Yahoo Finance',
        'footer-tax': 'Tax',
        'global-settings': 'Global Settings',
        'tax-rate-label': 'Tax Rate (%)',
        'tax-rate-help': 'Austria: 27.5% / Germany: 26.375%',
        'positions-title': 'Positions',
        'position': 'Position',
        'field-name': 'Name',
        'field-symbol': 'Symbol',
        'field-currency': 'Currency',
        'field-fallbacks': 'Fallback Symbols (comma-separated)',
        'field-qty': 'Quantity',
        'field-buy-date': 'Buy Date',
        'field-buy-price': 'Buy Price',
        'field-age': 'AGE per Share',
        'field-type': 'Type',
        'type-etf': 'ETF',
        'type-stock': 'Stock',
        'btn-add-position': 'Add Position',
        'confirm-delete': 'Do you really want to delete this position?',
        'range-all': 'All Time',
        'range-10y': '10 Years',
        'range-5y': '5 Years',
        'range-1y': '1 Year',
        'range-ytd': 'YTD',
        'range-1m': '1 Month',
        'range-1w': '1 Week',
        'positions-in': 'Positions in'
    }
};

// Register Chart.js datalabels plugin
Chart.register(ChartDataLabels);

// Chart instances
let allocationChart, performanceChart, historicalChart;

// Main data storage
let portfolioData = [];
let historicalData = {};
let currentTimeRange = 'all';
let hiddenDatasets = new Set(); // Track which datasets are hidden

// Utility functions
function getCurrencySymbol(currency) {
    const symbols = {
        'EUR': '€',
        'USD': '$',
        'GBP': '£',
        'CHF': 'CHF'
    };
    return symbols[currency] || currency;
}

function formatCurrency(value, currency = 'EUR') {
    const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency
    }).format(value);
}

function formatNumber(value, decimals = 2) {
    const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
    return new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
}

function formatPercent(value) {
    return `${formatNumber(value)}%`;
}

function translate(key) {
    return translations[currentLang][key] || key;
}

function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('preferred_language', lang);
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = translate(key);
    });
    
    // Update language toggle buttons
    document.getElementById('lang-de').className = 'px-3 py-1 rounded-md transition-colors flex items-center gap-1' + 
        (lang === 'de' ? ' bg-white shadow-sm' : '');
    document.getElementById('lang-us').className = 'px-3 py-1 rounded-md transition-colors flex items-center gap-1' + 
        (lang === 'en' ? ' bg-white shadow-sm' : '');
}

function guessCurrency(symbol) {
    const eurSuffixes = ['.DE', '.PA', '.AS', '.MI', '.SW', '.IR', '.VI', '.F', '.BE', '.HA', '.TG'];
    return eurSuffixes.some(suffix => symbol.endsWith(suffix)) ? 'EUR' : 'USD';
}

function parseDate(dateStr) {
    return new Date(dateStr + 'T00:00:00Z');
}

function getDateRangeFilter(range) {
    const now = new Date();
    let startDate;
    
    switch(range) {
        case '1w':
            startDate = new Date(now);
            startDate.setDate(now.getDate() - 7);
            break;
        case '1m':
            startDate = new Date(now);
            startDate.setMonth(now.getMonth() - 1);
            break;
        case 'ytd':
            startDate = new Date(now.getFullYear(), 0, 1);
            break;
        case '1y':
            startDate = new Date(now);
            startDate.setFullYear(now.getFullYear() - 1);
            break;
        case '5y':
            startDate = new Date(now);
            startDate.setFullYear(now.getFullYear() - 5);
            break;
        case '10y':
            startDate = new Date(now);
            startDate.setFullYear(now.getFullYear() - 10);
            break;
        case 'all':
        default:
            return null; // No filter
    }
    
    return startDate;
}

function showError(message) {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('error-alert').classList.remove('hidden');
    document.getElementById('error-message').textContent = message;
}

function hideLoading() {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    
    // Update footer with current tax rate
    const taxRateFormatted = currentLang === 'de' 
        ? taxRate.toString().replace('.', ',') + '%'
        : taxRate + '%';
    document.getElementById('footer-tax-rate').textContent = taxRateFormatted;
    
    // Update last updated timestamp
    const locale = currentLang === 'de' ? 'de-DE' : 'en-US';
    document.getElementById('last-update').textContent = new Date().toLocaleString(locale);
}

// API calls
async function fetchStockData(symbols) {
    try {
        const response = await fetch('api.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ symbols: symbols })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (!result.success) {
            throw new Error(result.error || 'Unknown error');
        }
        
        return result.data;
    } catch (error) {
        console.error('Error fetching stock data:', error);
        throw error;
    }
}

// Portfolio calculations
function calculatePortfolioMetrics(stockData) {
    const results = [];
    let totalInvested = 0;
    let totalValue = 0;
    let totalGain = 0;
    let totalTax = 0;

    for (const item of PORTFOLIO) {
        const data = stockData[item.symbol];
        if (!data || !data.current_price) {
            console.warn(`No data for ${item.symbol}`);
            continue;
        }

        const currentPrice = data.current_price;
        const currency = guessCurrency(data.used_symbol || item.symbol);
        
        // Apply currency conversion if needed (USD to EUR)
        const currentPriceEur = currency === 'USD' ? currentPrice * data.fx_rate : currentPrice;

        const buyPrice = item.buy_price_eur;
        const ageAdj = item.is_etf ? item.age_per_share_eur : 0;
        const taxBasis = buyPrice + ageAdj;

        const unrealizedGainPerShare = currentPriceEur - buyPrice;
        const taxableGainPerShare = Math.max(0, currentPriceEur - taxBasis);

        const invested = buyPrice * item.qty;
        const valueToday = currentPriceEur * item.qty;
        const unrealizedGain = unrealizedGainPerShare * item.qty;
        const taxableGain = taxableGainPerShare * item.qty;
        const taxDue = taxableGain * (taxRate / 100);

        const gainPercent = invested > 0 ? (valueToday / invested - 1) * 100 : 0;
        const gainPercentAfterTax = invested > 0 ? ((valueToday - taxDue) / invested - 1) * 100 : 0;

        results.push({
            ...item,
            used_symbol: data.used_symbol || item.symbol,
            display_currency: item.currency || 'EUR',
            current_price_eur: currentPriceEur,
            invested: invested,
            value_today: valueToday,
            unrealized_gain: unrealizedGain,
            taxable_gain: taxableGain,
            tax_due: taxDue,
            gain_percent: gainPercent,
            gain_percent_after_tax: gainPercentAfterTax,
            historical_data: data.historical || []
        });

        totalInvested += invested;
        totalValue += valueToday;
        totalGain += unrealizedGain;
        totalTax += taxDue;
    }

    return {
        items: results,
        totals: {
            invested: totalInvested,
            value: totalValue,
            gain: totalGain,
            tax: totalTax,
            gain_percent: totalInvested > 0 ? (totalValue / totalInvested - 1) * 100 : 0
        }
    };
}

// UI Updates
function updateSummaryCards(items) {
    // Group by currency
    const byCurrency = {};
    items.forEach(item => {
        const curr = item.display_currency;
        if (!byCurrency[curr]) {
            byCurrency[curr] = {
                invested: 0,
                value: 0,
                gain: 0,
                tax: 0
            };
        }
        byCurrency[curr].invested += item.invested;
        byCurrency[curr].value += item.value_today;
        byCurrency[curr].gain += item.unrealized_gain;
        byCurrency[curr].tax += item.tax_due;
    });
    
    // Get container and clear it
    const container = document.getElementById('summary-cards-container');
    container.innerHTML = '';
    
    // Create cards for each currency
    Object.keys(byCurrency).sort().forEach(currency => {
        const data = byCurrency[currency];
        const gainPercent = data.invested > 0 ? (data.value / data.invested - 1) * 100 : 0;
        
        // Add currency section header
        const headerDiv = document.createElement('div');
        headerDiv.className = 'mb-3';
        headerDiv.innerHTML = `<h2 class="text-xl font-bold text-gray-700">${translate('positions-in')} ${currency}</h2>`;
        container.appendChild(headerDiv);
        
        // Add grid container for this currency
        const gridDiv = document.createElement('div');
        gridDiv.className = 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8';
        gridDiv.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold text-gray-900" data-i18n="total-value">${translate('total-value')}</h3>
                <p class="text-3xl font-bold text-blue-600 mt-2">${formatCurrency(data.value, currency)}</p>
                <p class="text-sm text-gray-500 mt-1" data-i18n="current-market-value">${translate('current-market-value')}</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold text-gray-900" data-i18n="invested">${translate('invested')}</h3>
                <p class="text-3xl font-bold text-gray-600 mt-2">${formatCurrency(data.invested, currency)}</p>
                <p class="text-sm text-gray-500 mt-1" data-i18n="originally-invested">${translate('originally-invested')}</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold text-gray-900" data-i18n="unrealized-gain">${translate('unrealized-gain')}</h3>
                <p class="text-3xl font-bold ${data.gain >= 0 ? 'text-green-600' : 'text-red-600'} mt-2">${formatCurrency(data.gain, currency)}</p>
                <p class="text-sm text-gray-500 mt-1">${formatPercent(gainPercent)}</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold text-gray-900" data-i18n="tax-on-sale">${translate('tax-on-sale')}</h3>
                <p class="text-3xl font-bold text-red-600 mt-2">${formatCurrency(data.tax, currency)}</p>
                <p class="text-sm text-gray-500 mt-1" data-i18n="tax-description">${taxRate}% ${translate('tax-description').split('%')[1] || ''}</p>
            </div>
        `;
        container.appendChild(gridDiv);
    });
}

function updatePortfolioTable(items) {
    const tbody = document.getElementById('portfolio-table');
    tbody.innerHTML = '';

    items.forEach(item => {
        const row = document.createElement('tr');
        const currency = item.display_currency;
        
        const gainClass = item.unrealized_gain >= 0 ? 'text-green-600' : 'text-red-600';
        const shortName = item.name.length > 40 ? item.name.substring(0, 37) + '...' : item.name;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${shortName}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.used_symbol}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">${getCurrencySymbol(currency)} ${currency}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${item.qty}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatCurrency(item.buy_price_eur, currency)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatCurrency(item.current_price_eur, currency)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatCurrency(item.value_today, currency)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm ${gainClass}">${formatCurrency(item.unrealized_gain, currency)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm ${gainClass}">${formatPercent(item.gain_percent)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-red-600">${formatCurrency(item.tax_due, currency)}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Charts
function createAllocationChart(items) {
    const ctx = document.getElementById('allocation-chart').getContext('2d');
    
    if (allocationChart) {
        allocationChart.destroy();
    }

    const labels = items.map(item => item.name.split('(')[0].trim());
    const data = items.map(item => item.value_today);
    const colors = [
        '#3B82F6', // blue
        '#10B981', // emerald
        '#F59E0B', // amber
        '#EF4444', // red
        '#8B5CF6', // violet
        '#06B6D4'  // cyan
    ];

    allocationChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        boxWidth: 12,
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${context.label}: ${formatCurrency(value)} (${percentage}%)`;
                        }
                    }
                },
                datalabels: {
                    display: true,
                    color: '#ffffff',
                    font: {
                        weight: 'bold',
                        size: 16
                    },
                    formatter: function(value, context) {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return percentage + '%';
                    },
                    anchor: 'center',
                    align: 'center'
                }
            }
        }
    });
}

function createPerformanceChart(items) {
    const ctx = document.getElementById('performance-chart').getContext('2d');
    
    if (performanceChart) {
        performanceChart.destroy();
    }

    const labels = items.map(item => item.name.split('(')[0].trim());
    const gainData = items.map(item => item.gain_percent);
    const colors = gainData.map(gain => gain >= 0 ? '#10B981' : '#EF4444');

    performanceChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Performance (%)',
                data: gainData,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                datalabels: {
                    display: false
                },
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Performance: ${context.parsed.y.toFixed(2)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

function createHistoricalChart(items, timeRange = 'all') {
    const ctx = document.getElementById('historical-chart').getContext('2d');
    
    if (historicalChart) {
        historicalChart.destroy();
    }
    
    // Get date filter
    const filterDate = getDateRangeFilter(timeRange);

    const datasets = items.map((item, index) => {
        const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];
        const historical = item.historical_data || [];
        const datasetLabel = item.name.split('(')[0].trim();
        
        // Filter data by date range
        const filteredHistorical = filterDate 
            ? historical.filter(point => new Date(point.date) >= filterDate)
            : historical;
        
        let data = filteredHistorical.map(point => ({
            x: new Date(point.date), // Convert string to Date object
            y: point.price * item.qty // Total value for this position
        }));

        // Anchor first point to user's buy price if within range
        const buyDate = new Date(item.buy_date + 'T00:00:00Z');
        const anchorValue = (item.buy_price_eur || 0) * item.qty;
        const includeAnchor = !filterDate || buyDate >= filterDate;
        if (includeAnchor) {
            if (data.length === 0 || data[0].x > buyDate) {
                data.unshift({ x: buyDate, y: anchorValue });
            } else if (data[0].x.getTime() === buyDate.getTime()) {
                data[0].y = anchorValue;
            }
        }

        return {
            label: datasetLabel,
            data: data,
            borderColor: colors[index % colors.length],
            backgroundColor: colors[index % colors.length] + '20',
            borderWidth: 2,
            fill: false,
            tension: 0.1,
            hidden: hiddenDatasets.has(datasetLabel) // Restore hidden state
        };
    });

    historicalChart = new Chart(ctx, {
        type: 'line',
        data: {
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                datalabels: {
                    display: false
                },
                legend: {
                    position: 'bottom',
                    labels: {
                        boxWidth: 12,
                        padding: 15
                    },
                    onClick: function(e, legendItem, legend) {
                        const index = legendItem.datasetIndex;
                        const ci = legend.chart;
                        const meta = ci.getDatasetMeta(index);
                        const label = ci.data.datasets[index].label;
                        
                        // Toggle visibility
                        meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
                        
                        // Track hidden state
                        if (meta.hidden) {
                            hiddenDatasets.add(label);
                        } else {
                            hiddenDatasets.delete(label);
                        }
                        
                        ci.update();
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'day',
                        displayFormats: {
                            day: 'dd.MM.yyyy'
                        }
                    },
                    title: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    },
                    title: {
                        display: false
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
}

// Main initialization
async function initializePortfolio() {
    try {
        // Extract unique symbols for API call
        const symbols = PORTFOLIO.map(item => ({
            symbol: item.symbol,
            fallbacks: item.fallbacks || [],
            start_date: item.buy_date
        }));

        // Fetch stock data
        const stockData = await fetchStockData(symbols);
        
        // Calculate portfolio metrics
        const results = calculatePortfolioMetrics(stockData);
        portfolioData = results.items;

        // Update UI
        updateSummaryCards(results.items);
        updatePortfolioTable(results.items);
        
        // Create charts
        createAllocationChart(results.items);
        createPerformanceChart(results.items);
        createHistoricalChart(results.items, currentTimeRange);
        
        // Highlight active time range button
        updateTimeRangeButtons(currentTimeRange);
        
        hideLoading();
        
    } catch (error) {
        console.error('Error initializing portfolio:', error);
        showError('Fehler beim Laden der Portfolio-Daten: ' + error.message);
    }
}

// ============================================================================
// SETTINGS MODAL & LOCAL STORAGE
// ============================================================================

// Load portfolio from localStorage or use default
function loadPortfolio() {
    const saved = localStorage.getItem('portfolio_data');
    if (saved) {
        try {
            PORTFOLIO = JSON.parse(saved);
            console.log('Portfolio loaded from localStorage');
        } catch (e) {
            console.error('Error parsing saved portfolio:', e);
            PORTFOLIO = [...DEFAULT_PORTFOLIO];
        }
    } else {
        PORTFOLIO = [...DEFAULT_PORTFOLIO];
    }
    
    // Load tax rate
    const savedTaxRate = localStorage.getItem('tax_rate');
    if (savedTaxRate) {
        taxRate = parseFloat(savedTaxRate);
    } else {
        taxRate = DEFAULT_TAX_RATE;
    }
}

// Save portfolio to localStorage
function savePortfolio() {
    localStorage.setItem('portfolio_data', JSON.stringify(PORTFOLIO));
    // Save tax rate
    const newTaxRate = parseFloat(document.getElementById('global-tax-rate').value);
    if (!isNaN(newTaxRate) && newTaxRate >= 0 && newTaxRate <= 100) {
        taxRate = newTaxRate;
        localStorage.setItem('tax_rate', taxRate.toString());
    }
    console.log('Portfolio and settings saved to localStorage');
}

// Render portfolio editor
function renderPortfolioEditor() {
    const editor = document.getElementById('portfolio-editor');
    editor.innerHTML = '';
    
    // Set global tax rate
    document.getElementById('global-tax-rate').value = taxRate;
    
    PORTFOLIO.forEach((item, index) => {
        const currency = item.currency || 'EUR';
        const itemDiv = document.createElement('div');
        itemDiv.className = 'bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200';
        itemDiv.innerHTML = `
            <div class="flex justify-between items-start mb-3">
                <h3 class="font-semibold text-gray-900">${translate('position')} ${index + 1}</h3>
                <button class="delete-position text-red-600 hover:text-red-800" data-index="${index}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-name')}</label>
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="name" value="${item.name}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-symbol')}</label>
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="symbol" value="${item.symbol}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-currency')}</label>
                    <select class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                            data-index="${index}" data-field="currency">
                        <option value="EUR" ${currency === 'EUR' ? 'selected' : ''}>€ EUR</option>
                        <option value="USD" ${currency === 'USD' ? 'selected' : ''}>$ USD</option>
                        <option value="GBP" ${currency === 'GBP' ? 'selected' : ''}>£ GBP</option>
                        <option value="CHF" ${currency === 'CHF' ? 'selected' : ''}>CHF</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-fallbacks')}</label>
                    <input type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="fallbacks" value="${item.fallbacks.join(', ')}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-qty')}</label>
                    <input type="number" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="qty" value="${item.qty}" min="1">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-buy-date')}</label>
                    <input type="date" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="buy_date" value="${item.buy_date}">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-buy-price')} (${currency})</label>
                    <input type="number" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="buy_price_eur" value="${item.buy_price_eur}" min="0">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-age')} (${currency})</label>
                    <input type="number" step="0.01" class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                           autocomplete="off" data-index="${index}" data-field="age_per_share_eur" value="${item.age_per_share_eur}" min="0">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">${translate('field-type')}</label>
                    <select class="w-full px-3 py-2 border border-gray-300 rounded-md" 
                            data-index="${index}" data-field="is_etf">
                        <option value="true" ${item.is_etf ? 'selected' : ''}>${translate('type-etf')}</option>
                        <option value="false" ${!item.is_etf ? 'selected' : ''}>${translate('type-stock')}</option>
                    </select>
                </div>
            </div>
        `;
        editor.appendChild(itemDiv);
    });
    
    // Add event listeners for input changes
    editor.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('change', handleFieldChange);
    });
    
    // Add event listeners for delete buttons
    editor.querySelectorAll('.delete-position').forEach(btn => {
        btn.addEventListener('click', handleDeletePosition);
    });
}

// Handle field changes
function handleFieldChange(e) {
    const index = parseInt(e.target.dataset.index);
    const field = e.target.dataset.field;
    let value = e.target.value;
    
    // Parse values based on field type
    if (field === 'qty') {
        value = parseInt(value);
    } else if (field === 'buy_price_eur' || field === 'age_per_share_eur') {
        value = parseFloat(value);
    } else if (field === 'is_etf') {
        value = value === 'true';
    } else if (field === 'fallbacks') {
        value = value.split(',').map(s => s.trim()).filter(s => s);
    }
    
    PORTFOLIO[index][field] = value;
}

// Handle delete position
function handleDeletePosition(e) {
    const index = parseInt(e.currentTarget.dataset.index);
    if (confirm(translate('confirm-delete'))) {
        PORTFOLIO.splice(index, 1);
        renderPortfolioEditor();
    }
}

// Add new position
function addNewPosition() {
    const newPosition = {
        name: translate('position') + " " + (PORTFOLIO.length + 1),
        symbol: "SYMBOL.DE",
        currency: "EUR",
        fallbacks: [],
        qty: 1,
        buy_date: new Date().toISOString().split('T')[0],
        buy_price_eur: 0.00,
        age_per_share_eur: 0.00,
        is_etf: true
    };
    PORTFOLIO.push(newPosition);
    renderPortfolioEditor();
}

// Modal controls
function openSettingsModal() {
    document.getElementById('settings-modal').classList.remove('hidden');
    renderPortfolioEditor();
}

function closeSettingsModal() {
    document.getElementById('settings-modal').classList.add('hidden');
}

function saveAndReload() {
    savePortfolio();
    closeSettingsModal();
    // Show loading and reinitialize
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('main-content').classList.add('hidden');
    initializePortfolio();
}

function previewChanges() {
    closeSettingsModal();
    // Just reload without saving
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('main-content').classList.add('hidden');
    initializePortfolio();
}

// CSV Download function
function downloadCSV() {
    if (portfolioData.length === 0) {
        alert('Keine Daten zum Exportieren verfügbar.');
        return;
    }
    
    const headers = [
        translate('table-name'),
        translate('table-symbol'),
        translate('field-currency'),
        translate('table-qty'),
        translate('table-buy-price'),
        translate('table-current'),
        translate('table-value-today'),
        translate('table-gain'),
        translate('table-gain-pct'),
        translate('table-tax')
    ];
    
    const separator = currentLang === 'de' ? ';' : ',';
    const decimal = currentLang === 'de' ? ',' : '.';
    
    // Format number for CSV
    const formatForCSV = (num) => {
        return num.toFixed(2).replace('.', decimal);
    };
    
    const rows = portfolioData.map(item => [
        `\"${item.name}\"`,
        item.used_symbol,
        item.display_currency,
        item.qty,
        formatForCSV(item.buy_price_eur),
        formatForCSV(item.current_price_eur),
        formatForCSV(item.value_today),
        formatForCSV(item.unrealized_gain),
        formatForCSV(item.gain_percent),
        formatForCSV(item.tax_due)
    ].join(separator));
    
    const csv = [headers.join(separator), ...rows].join('\n');
    
    // Create download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    const timestamp = new Date().toISOString().split('T')[0];
    
    link.setAttribute('href', url);
    link.setAttribute('download', `portfolio_${timestamp}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Update time range button styles
function updateTimeRangeButtons(activeRange) {
    document.querySelectorAll('.time-range-btn').forEach(btn => {
        const range = btn.getAttribute('data-range');
        if (range === activeRange) {
            btn.className = 'time-range-btn px-3 py-1 text-sm rounded-md border-2 border-blue-600 bg-blue-50 text-blue-700 font-semibold transition-colors';
        } else {
            btn.className = 'time-range-btn px-3 py-1 text-sm rounded-md border border-gray-300 hover:bg-gray-100 transition-colors';
        }
    });
}

// Handle time range button clicks
function handleTimeRangeChange(range) {
    currentTimeRange = range;
    if (portfolioData.length > 0) {
        createHistoricalChart(portfolioData, range);
        updateTimeRangeButtons(range);
    }
}

// Event listeners for settings
document.addEventListener('DOMContentLoaded', () => {
    // Load language preference
    const savedLang = localStorage.getItem('preferred_language') || 'de';
    currentLang = savedLang;
    updateLanguage(savedLang);
    
    // Load portfolio
    loadPortfolio();
    
    // Language toggle
    document.getElementById('lang-de').addEventListener('click', () => {
        updateLanguage('de');
    });
    document.getElementById('lang-us').addEventListener('click', () => {
        updateLanguage('en');
    });
    
    // Settings button
    document.getElementById('settings-btn').addEventListener('click', openSettingsModal);
    document.getElementById('close-settings-btn').addEventListener('click', closeSettingsModal);
    document.getElementById('cancel-settings-btn').addEventListener('click', () => {
        loadPortfolio(); // Reload from storage to discard changes
        closeSettingsModal();
    });
    document.getElementById('preview-settings-btn').addEventListener('click', previewChanges);
    document.getElementById('save-settings-btn').addEventListener('click', saveAndReload);
    document.getElementById('add-position-btn').addEventListener('click', addNewPosition);
    
    // CSV Download
    document.getElementById('download-csv-btn').addEventListener('click', downloadCSV);
    
    // Time range buttons
    document.querySelectorAll('.time-range-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const range = e.currentTarget.getAttribute('data-range');
            handleTimeRangeChange(range);
        });
    });
    
    // Close modal on outside click
    document.getElementById('settings-modal').addEventListener('click', (e) => {
        if (e.target.id === 'settings-modal') {
            closeSettingsModal();
        }
    });
    
    // Initialize portfolio
    initializePortfolio();
});
