import React from 'react';
import './App.css';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Shadow The Atomic</h1>
        <p>
          Welcome to Shadow The Atomic React Application
        </p>
      </header>
      <SpeedInsights />
    </div>
  );
}

export default App;
