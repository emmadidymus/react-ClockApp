
import React, { useState, useEffect } from 'react';

function ClockApp() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(
      () => setTime(new Date().toLocaleTimeString()),
      1000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Live Clock ⏰</h1>
      <h2>{time}</h2>
    </div>
  );
}

export default ClockApp;
