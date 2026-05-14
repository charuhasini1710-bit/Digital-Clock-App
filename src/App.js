// ============================================================
// App.js — Root component that assembles the full application
// Renders the header, DigitalClock, and Stopwatch sections
// ============================================================
import React from 'react';
import './App.css';
import DigitalClock from './components/DigitalClock';
import Stopwatch from './components/Stopwatch';

function App() {
  return (
    <div className="app">
      {/* Background grid overlay for futuristic grid effect */}
      <div className="bg-grid" />

      {/* Ambient glow blobs in background */}
      <div className="glow-blob blob-1" />
      <div className="glow-blob blob-2" />
      <div className="glow-blob blob-3" />

      {/* ---- App Header ---- */}
      <header className="app-header">
        <div className="header-icon">◉</div>
        <h1 className="app-title">CHRONO<span className="title-accent">DASH</span></h1>
        <p className="app-subtitle">Real-Time Clock &amp; Precision Stopwatch</p>
        <div className="header-line" />
      </header>

      {/* ---- Main Content ---- */}
      <main className="app-main">
        {/* Digital Clock Section */}
        <DigitalClock />

        {/* Divider */}
        <div className="section-divider">
          <span className="divider-line" />
          <span className="divider-icon">⟡</span>
          <span className="divider-line" />
        </div>

        {/* Stopwatch Section */}
        <Stopwatch />
      </main>

      {/* ---- Footer ---- */}
      <footer className="app-footer">
        <span>Built with React · ChronoDash v1.0</span>
      </footer>
    </div>
  );
}

export default App;