import React, { useState, useEffect } from 'react';

function DigitalClock() {
  // State to hold current time
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Set up interval to update time every second
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function: clear interval on unmount
    return () => {
      clearInterval(timer);
    };
  }, []); // Empty array = run once on mount

  return (
    <div className="time">
      {time.toLocaleTimeString()}
    </div>
  );
}

export default DigitalClock;
