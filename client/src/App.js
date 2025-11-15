import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import Dashboard from './components/Dashboard';
import SignalsList from './components/SignalsList';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    fetchSignals();
    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, []);

  const fetchSignals = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/signals`);
      setSignals(response.data);
    } catch (error) {
      console.error('Error fetching signals:', error);
    } finally {
      setLoading(false);
    }
  };

  const connectWebSocket = () => {
    const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:3001';
    const websocket = new WebSocket(wsUrl);

    websocket.onopen = () => {
      console.log('WebSocket connected');
    };

    websocket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'NEW_SIGNAL') {
        setSignals((prev) => [message.data, ...prev]);
      }
    };

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    websocket.onclose = () => {
      console.log('WebSocket disconnected');
      // Reconnect after 5 seconds
      setTimeout(connectWebSocket, 5000);
    };

    setWs(websocket);
  };

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Trading Signals Dashboard</h1>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/signals">Signals</Link>
          </nav>
        </header>

        <main className="App-main">
          <Routes>
            <Route
              path="/"
              element={<Dashboard signals={signals} loading={loading} />}
            />
            <Route
              path="/signals"
              element={<SignalsList signals={signals} loading={loading} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
