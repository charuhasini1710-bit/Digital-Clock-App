// ============================================================
// Stopwatch.jsx — A precise stopwatch with H:M:S:ms display
// Uses useRef to store interval ID, preventing duplicate timers
// ============================================================
import React, { useState, useEffect, useRef } from 'react';

const Stopwatch = () => {
  // elapsed stores total milliseconds since start
  const [elapsed, setElapsed] = useState(0);
  // isRunning controls whether the stopwatch is ticking
  const [isRunning, setIsRunning] = useState(false);

  // useRef stores the interval ID WITHOUT causing re-renders
  // This is the key to preventing multiple intervals from stacking
  const intervalRef = useRef(null);

  // startTime stores when we last started/resumed (as a timestamp)
  // This ensures accuracy even if the tab is backgrounded briefly
  const startTimeRef = useRef(null);
  // baseElapsed stores elapsed time accumulated before the last pause
  const baseElapsedRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      // Record the exact moment we started this interval
      startTimeRef.current = Date.now();

      // Update elapsed every 10ms for smooth millisecond display
      intervalRef.current = setInterval(() => {
        setElapsed(baseElapsedRef.current + (Date.now() - startTimeRef.current));
      }, 10);
    } else {
      // When stopped: save current elapsed to base for next resume
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        baseElapsedRef.current = elapsed;
      }
    }

    // CLEANUP: always clear interval when effect re-runs or component unmounts
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]); // Only re-run when isRunning changes

  // --- Control handlers ---

  const handleStart = () => {
    if (!isRunning) setIsRunning(true);
  };

  const handleStop = () => {
    if (isRunning) setIsRunning(false);
  };

  const handleReset = () => {
    // Stop any running interval immediately
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    // Reset all state and refs to zero
    setIsRunning(false);
    setElapsed(0);
    baseElapsedRef.current = 0;
    startTimeRef.current = null;
  };

  // --- Derive H / M / S / ms from total elapsed milliseconds ---
  const ms = elapsed % 1000;
  const totalSeconds = Math.floor(elapsed / 1000);
  const secs = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const mins = totalMinutes % 60;
  const hrs = Math.floor(totalMinutes / 60);

  // Zero-pad helper
  const pad = (n, digits = 2) => String(n).padStart(digits, '0');

  return (
    <div className="stopwatch-card">
      <div className="card-label">◈ STOPWATCH</div>

      {/* Main time display */}
      <div className="stopwatch-display">
        <div className="sw-time">
          <span className="sw-segment">
            <span className="sw-num">{pad(hrs)}</span>
            <span className="sw-unit">HRS</span>
          </span>
          <span className="sw-colon">:</span>
          <span className="sw-segment">
            <span className="sw-num">{pad(mins)}</span>
            <span className="sw-unit">MIN</span>
          </span>
          <span className="sw-colon">:</span>
          <span className="sw-segment">
            <span className="sw-num">{pad(secs)}</span>
            <span className="sw-unit">SEC</span>
          </span>
          <span className="sw-dot">.</span>
          <span className="sw-segment ms-segment">
            <span className="sw-num sw-ms">{pad(ms, 3)}</span>
            <span className="sw-unit">MS</span>
          </span>
        </div>
      </div>

      {/* Status indicator */}
      <div className={`status-badge ${isRunning ? 'status-running' : elapsed > 0 ? 'status-paused' : 'status-idle'}`}>
        {isRunning ? '● RUNNING' : elapsed > 0 ? '■ PAUSED' : '○ READY'}
      </div>

      {/* Control buttons */}
      <div className="sw-controls">
        <button
          className={`sw-btn btn-start ${isRunning ? 'btn-active' : ''}`}
          onClick={handleStart}
          disabled={isRunning}
        >
          ▶ START
        </button>

        <button
          className={`sw-btn btn-stop ${!isRunning && elapsed > 0 ? 'btn-active' : ''}`}
          onClick={handleStop}
          disabled={!isRunning}
        >
          ■ STOP
        </button>

        <button
          className="sw-btn btn-reset"
          onClick={handleReset}
        >
          ↺ RESET
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;