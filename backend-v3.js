require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const WebSocket = require('ws');
const cron = require('node-cron');
const cheerio = require('cheerio');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database file path
const DB_FILE = path.join(__dirname, 'database-v3-complete.json');

// Load database
async function loadDatabase() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading database:', error);
    return { signals: [], config: {} };
  }
}

// Save database
async function saveDatabase(data) {
  try {
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
    console.log('Database saved successfully');
  } catch (error) {
    console.error('Error saving database:', error);
  }
}

// WebSocket server
const wss = new WebSocket.Server({ noServer: true });

wss.on('connection', (ws) => {
  console.log('New WebSocket connection');

  ws.on('message', (message) => {
    console.log('Received:', message);
  });

  ws.on('close', () => {
    console.log('WebSocket connection closed');
  });
});

// Broadcast to all connected clients
function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
}

// API Routes
app.get('/', (req, res) => {
  res.json({ message: 'Trading Signals Dashboard API', version: '3.0' });
});

app.get('/api/signals', async (req, res) => {
  try {
    const db = await loadDatabase();
    res.json(db.signals || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch signals' });
  }
});

app.post('/api/signals', async (req, res) => {
  try {
    const db = await loadDatabase();
    const newSignal = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString()
    };

    db.signals = db.signals || [];
    db.signals.push(newSignal);

    await saveDatabase(db);
    broadcast({ type: 'NEW_SIGNAL', data: newSignal });

    res.status(201).json(newSignal);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create signal' });
  }
});

app.get('/api/config', async (req, res) => {
  try {
    const db = await loadDatabase();
    res.json(db.config || {});
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch config' });
  }
});

// Scheduled tasks
// Example: Run every hour
cron.schedule('0 * * * *', async () => {
  console.log('Running scheduled task...');
  // Add your scheduled tasks here
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle WebSocket upgrade
server.on('upgrade', (request, socket, head) => {
  wss.handleUpgrade(request, socket, head, (ws) => {
    wss.emit('connection', ws, request);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
