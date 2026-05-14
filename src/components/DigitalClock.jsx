// ============================================================
// DigitalClock.jsx — Displays the current local time & date
// Uses useEffect + setInterval to update every second
// ============================================================
import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  // State to hold the current time object
  const [time, setTime] = useState(new Date());
  // State for blinking colon animation
  const [colonVisible, setColonVisible] = useState(true);

  useEffect(() => {
    // Tick every second — updates both time and colon blink
    const timerId = setInterval(() => {
      setTime(new Date());
      setColonVisible(prev => !prev); // Toggle colon visibility for blink effect
    }, 1000);

    // CLEANUP: Clear interval when component unmounts to prevent memory leaks
    return () => clearInterval(timerId);
  }, []); // Empty dependency array = runs only once on mount

  // --- Format helpers ---
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  // Convert 24hr to 12hr format
  const displayHours = hours % 12 || 12;

  // Zero-pad single digit numbers e.g. 9 → "09"
  const pad = (n) => String(n).padStart(2, '0');

  // Format date e.g. "Wednesday, May 13, 2026"
  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="clock-card">
      <div className="card-label">⟡ LIVE CLOCK</div>

      <div className="clock-display">
        {/* Hours */}
        <span className="time-segment">{pad(displayHours)}</span>

        {/* Blinking colon between hours and minutes */}
        <span className={`colon ${colonVisible ? 'visible' : 'hidden'}`}>:</span>

        {/* Minutes */}
        <span className="time-segment">{pad(minutes)}</span>

        {/* Blinking colon between minutes and seconds */}
        <span className={`colon ${colonVisible ? 'visible' : 'hidden'}`}>:</span>

        {/* Seconds */}
        <span className="time-segment">{pad(seconds)}</span>

        {/* AM/PM badge */}
        <span className="ampm">{ampm}</span>
      </div>

      {/* Current date displayed below the clock */}
      <div className="date-display">{dateStr}</div>

      {/* Decorative scan line effect */}
      <div className="scan-line" />
    </div>
  );
};

export default DigitalClock;