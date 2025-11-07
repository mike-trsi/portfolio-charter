# Portfolio Charter - Web Version

A modern, responsive web-based portfolio analysis tool for tracking ETF and stock investments with automatic tax calculations. Features multi-currency support, interactive charts, and configurable settings.

![Portfolio Charter](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

### 📊 Portfolio Analysis
- Real-time stock and ETF price tracking via Yahoo Finance
- Multi-currency support (EUR, USD, GBP, CHF)
- Automatic capital gains tax calculations
- Historical performance tracking
- Interactive charts with Chart.js

### 🌐 Multi-Language Support
- German (DE) and English (EN) interface
- Automatic number/currency formatting based on locale
- Date localization

### 💱 Multi-Currency Management
- Separate summary cards for each currency
- No mixed-currency calculations (avoids exchange rate estimation issues)
- Per-position currency selection

### 📈 Interactive Charts
- **Portfolio Allocation** - Doughnut chart with percentages
- **Performance Overview** - Bar chart showing gains/losses
- **Historical Price Chart** - Line chart with time range filters
  - All Time, 10Y, 5Y, 1Y, YTD, 1M, 1W
  - Legend selection preserved across range changes

### ⚙️ Configurable Settings
- Editable portfolio positions
- Configurable tax rate (default: 27.5% for Austria)
- Add/remove/edit positions via settings modal
- Local browser storage for persistence

### 📥 Data Export
- CSV download with proper locale formatting
- Includes all position details and calculations

## Quick Start

### Prerequisites
- PHP 7.4+ with `allow_url_fopen` enabled
- Modern web browser
- Internet connection (for Yahoo Finance data and CDN resources)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/portfolio-charter.git
cd portfolio-charter
```

2. Start the PHP development server:
```bash
php -S localhost:8000
```

3. Open your browser to:
```
http://localhost:8000
```

## File Structure

```
portfolio-charter/
├── index.html          # Main HTML page
├── portfolio.js        # JavaScript application logic
├── api.php            # PHP backend for Yahoo Finance API
├── README.md          # This file
├── README_WEB.md      # Detailed documentation
└── QUICKSTART_WEB.md  # Quick start guide
```

## Usage

### Adding Positions

1. Click the settings icon (⚙️) in the top right
2. Click "Position hinzufügen" / "Add Position"
3. Fill in the details:
   - Name
   - Symbol (Yahoo Finance ticker)
   - Currency (EUR, USD, GBP, CHF)
   - Quantity
   - Buy date
   - Buy price
   - AGE per share (for ETFs)
   - Type (ETF or Stock)
4. Click "Speichern & Aktualisieren" / "Save & Update"

### Changing Tax Rate

1. Open settings (⚙️)
2. Update "Steuersatz (%)" / "Tax Rate (%)"
3. Common rates:
   - Austria: 27.5%
   - Germany: 26.375%
   - Switzerland: varies by canton
4. Save changes

### Switching Languages

Click the flag buttons (🇩🇪 DE / 🇺🇸 EN) in the settings modal to switch between German and English.

### Time Range Filtering

Use the buttons above the historical chart to filter the view:
- **Gesamt / All Time** - Complete history
- **10 Jahre / 10 Years** - Last decade
- **5 Jahre / 5 Years** - Last 5 years
- **1 Jahr / 1 Year** - Last 12 months
- **YTD** - Year to date
- **1 Monat / 1 Month** - Last 30 days
- **1 Woche / 1 Week** - Last 7 days

## Configuration

All settings are stored in the browser's localStorage:
- Portfolio positions
- Tax rate
- Language preference

No data is sent to any server except Yahoo Finance (for stock prices).

## Technical Details

### Frontend
- **HTML5** with semantic markup
- **Tailwind CSS** for styling (via CDN)
- **Vanilla JavaScript** (no frameworks)
- **Chart.js** for data visualization
- **chartjs-adapter-date-fns** for time-series charts
- **chartjs-plugin-datalabels** for chart annotations

### Backend
- **PHP 7.4+** for Yahoo Finance API proxy
- Handles CORS and API rate limiting
- Supports symbol fallbacks
- Currency conversion (EUR/USD)

### Data Storage
- Browser localStorage for persistence
- No database required
- No user authentication needed

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### Local Development
```bash
php -S localhost:8000
```

### Apache/Nginx
1. Copy files to your web server's document root
2. Ensure PHP is properly configured
3. Verify `allow_url_fopen = On` in php.ini

### Shared Hosting
Upload all files to your hosting provider's public_html directory. Most shared hosts have PHP configured correctly by default.

## Privacy & Security

- **No data collection** - All data stays in your browser
- **No analytics** - No tracking scripts
- **Local storage only** - Settings stored in browser localStorage
- **API calls** - Only to Yahoo Finance for public stock data
- **Open source** - Review the code yourself

## Limitations

- Requires internet connection for real-time data
- Yahoo Finance API rate limits may apply
- Historical data limited to what Yahoo Finance provides
- No portfolio sharing features
- No cloud backup (localStorage only)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- **Yahoo Finance** for providing free stock market data
- **Chart.js** for excellent charting library
- **Tailwind CSS** for rapid UI development

## Support

For issues or questions:
1. Check the detailed documentation in `README_WEB.md`
2. Review `QUICKSTART_WEB.md` for common setup issues
3. Open an issue on GitHub

## Disclaimer

This tool is for informational purposes only. Always consult with a qualified tax advisor or financial professional before making investment decisions. Stock prices and calculations may not be 100% accurate. Use at your own risk.

---

Built with ❤️ for personal portfolio management