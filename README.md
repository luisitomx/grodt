# GRODT - Trading Signals Dashboard

A real-time trading signals dashboard built with Node.js and React, featuring WebSocket connections for live updates, automated data scraping, and a modern UI.

## Features

- Real-time trading signals via WebSocket
- Modern React-based dashboard with dark theme
- RESTful API backend with Express
- Automated data collection with cron jobs
- Web scraping capabilities with Cheerio
- GitHub Pages deployment ready

## Project Structure

```
/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions for deployment
├── client/                      # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── Dashboard.css
│   │   │   ├── SignalsList.js
│   │   │   └── SignalsList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env
├── backend-v3.js                # Node.js backend server
├── database-v3-complete.json    # JSON database
├── package.json                 # Backend dependencies
├── .env.example                 # Environment variables template
├── .gitignore
└── README.md
```

## Tech Stack

### Backend
- **Express** - Web framework
- **ws** - WebSocket server
- **axios** - HTTP client
- **node-cron** - Scheduled tasks
- **cheerio** - Web scraping
- **dotenv** - Environment configuration

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **axios** - API client
- **gh-pages** - GitHub Pages deployment

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd grodt
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

4. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Development

1. Start the backend server:
```bash
npm start
# or with nodemon for auto-reload
npm run dev
```

2. In a new terminal, start the frontend:
```bash
cd client
npm start
```

The backend will run on `http://localhost:3001` and the frontend on `http://localhost:3000`.

### Building for Production

Build the frontend:
```bash
cd client
npm run build
```

### Deployment

#### GitHub Pages

The project includes a GitHub Actions workflow for automatic deployment to GitHub Pages.

1. Enable GitHub Pages in your repository settings
2. Set the following secrets in your repository:
   - `REACT_APP_API_URL` - Your production API URL
   - `REACT_APP_WS_URL` - Your production WebSocket URL

3. Push to the main branch to trigger deployment

Or deploy manually:
```bash
cd client
npm run deploy
```

## API Endpoints

### GET `/`
Health check endpoint
```json
{
  "message": "Trading Signals Dashboard API",
  "version": "3.0"
}
```

### GET `/api/signals`
Get all trading signals
```json
[
  {
    "id": "1234567890",
    "symbol": "BTC/USD",
    "type": "buy",
    "entry": "45000",
    "target": "47000",
    "stopLoss": "44000",
    "status": "active",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST `/api/signals`
Create a new signal
```json
{
  "symbol": "BTC/USD",
  "type": "buy",
  "entry": "45000",
  "target": "47000",
  "stopLoss": "44000",
  "status": "active"
}
```

### GET `/api/config`
Get configuration

## WebSocket Events

Connect to WebSocket at `ws://localhost:3001`

### Events from server:
```json
{
  "type": "NEW_SIGNAL",
  "data": {
    "id": "1234567890",
    "symbol": "BTC/USD",
    ...
  }
}
```

## Environment Variables

### Backend (.env)
```
PORT=3001
NODE_ENV=development
DB_FILE=database-v3-complete.json
CORS_ORIGIN=http://localhost:3000
```

### Frontend (client/.env)
```
REACT_APP_API_URL=http://localhost:3001
REACT_APP_WS_URL=ws://localhost:3001
```

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Author

Basic exercise on live scraping of sources to reach a futile analysis
