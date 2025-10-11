'use client';

import { useState, useEffect } from 'react';
import { CountdownTime } from '../../types/index';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // 🎯 Set your launch date here (24-hour format)
    const launchDate = new Date('2025-10-25T00:00:00'); // October 25, 2025 midnight

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      if (distance <= 0) {
        // If the launch date has passed
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const CountdownItem = ({ value, label }: { value: number; label: string }) => (
    <div className="countdown-item">
      <span className="number">{String(value).padStart(2, '0')}</span>
      <span className="label">{label}</span>
    </div>
  );

  // ⏱️ When countdown finishes
  if (
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0
  ) {
    return (
      <div className="countdown">
        <div style={{ gridColumn: '1/-1', textAlign: 'center', fontSize: '2rem' }}>
          We are Live!
        </div>
      </div>
    );
  }

  return (
    <div className="countdown">
      <CountdownItem value={timeLeft.days} label="Days" />
      <CountdownItem value={timeLeft.hours} label="Hours" />
      <CountdownItem value={timeLeft.minutes} label="Minutes" />
      <CountdownItem value={timeLeft.seconds} label="Seconds" />
    </div>
  );
};

export default Countdown;
