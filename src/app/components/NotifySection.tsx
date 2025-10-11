'use client';

import { useState } from 'react';

const NotifySection = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const subscribe = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setMessage('Please enter your email address');
      setIsSuccess(false);
      setShowMessage(true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setMessage('Please enter a valid email address');
      setIsSuccess(false);
      setShowMessage(true);
      return;
    }

    setMessage('Thank you! We will notify you when we launch.');
    setIsSuccess(true);
    setShowMessage(true);
    setEmail('');

    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      subscribe();
    }
  };

  return (
    <div className="notify-section">
      <h3>Get Notified When We Launch</h3>
      <div className="input-group">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your email address"
        />
        <button className="submit-btn" onClick={subscribe}>
          Notify Me
        </button>
      </div>
      <div 
        className={`message ${showMessage ? 'show' : ''}`}
        style={{ color: isSuccess ? '#5eb3d6' : '#d67d7d' }}
      >
        {message}
      </div>
    </div>
  );
};

export default NotifySection;