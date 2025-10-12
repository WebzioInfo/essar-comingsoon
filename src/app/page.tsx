'use client';

import { useEffect, useRef } from 'react';
import ThreeScene from './components/ThreeScene';
import Countdown from './components/Countdown';
import NotifySection from './components/NotifySection';
import ContactSection from './components/ContactSection';
import Logo from '../assests/essar_logo.png';
import Image from 'next/image';

export default function Home() {
  const quoteContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const quoteContainer = quoteContainerRef.current;
    if (!quoteContainer) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = quoteContainer.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      quoteContainer.style.setProperty('--x', x + '%');
      quoteContainer.style.setProperty('--y', y + '%');
    };

    quoteContainer.addEventListener('mousemove', handleMouseMove);

    return () => {
      quoteContainer.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <ThreeScene />
      
      <div className="content">
      <div className="logo flex justify-center items-center">
          <Image
            src={Logo}
            alt="Essar Enterprises Logo"
            width={180} // adjust size
            height={60}
            className="object-contain"
            priority
          />
        </div>

        <div className="tagline">Building Businesses, Not Just Plants</div>
        
        <div className="wave-divider"></div>
        
        <div ref={quoteContainerRef} className="quote-container">
          <div className="quote">
            At <span className="highlight">Essar</span>, we don&apos;t just build plants, we{' '}
            <span className="highlight">build businesses</span>. My two decades of industry 
            experience ensure every client gets not only the right machinery but also the 
            right knowledge to run a <span className="highlight">sustainable and profitable plant</span>.
          </div>
        </div>
       <div className="redesign-notice text-center text-[#e6d8b8] mt-6 text-lg opacity-80 animate-fadeIn">
        We are redesigning. Thanks for checking — we will finish soon.
      </div>


        <Countdown />
        <NotifySection />
        <ContactSection />
      </div>

      <style jsx>{`
        .content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 40px 20px;
        }

        .logo {
    display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
}
.logo img {
  width: 180px;
  height: auto;
  object-fit: contain;
}

        .tagline {
          font-size: 1.1rem;
          margin-top: 20px;
          margin-bottom: 60px;
          opacity: 0;
          animation: fadeInUp 1.5s ease 0.3s forwards;
          color: #034866;
          letter-spacing: 2px;
          font-weight: 300;
        }

        .redesign-notice {
  color: #034866;
  text-align: center;
  margin-top: 1.5rem;
  font-size: 1.125rem; /* ~text-lg */
  letter-spacing: 0.5px;
  font-weight: 500;
  opacity: 0.9;
  animation: fadeIn 1.8s ease-in-out forwards, glowPulse 4s ease-in-out infinite alternate;
}

/* Fade-in entrance animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 0.9;
    transform: translateY(0);
  }
}

/* Soft glowing pulse in white-blue tones */
@keyframes glowPulse {
  from {
    text-shadow: 0 0 6px rgba(255, 255, 255, 0.3),
                 0 0 12px rgba(3, 72, 102, 0.3);
  }
  to {
    text-shadow: 0 0 12px rgba(255, 255, 255, 0.7),
                 0 0 24px rgba(3, 72, 102, 0.6);
  }
}

        .wave-divider {
          width: 100%;
          max-width: 800px;
          height: 2px;
          margin: 40px 0;
          position: relative;
          overflow: hidden;
        }

        .wave-divider::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 200%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #5eb3d6, transparent);
          animation: wave 3s linear infinite;
        }

        .quote-container {
          max-width: 800px;
          padding: 50px;
          margin: 40px 0;
          background: rgba(94, 179, 214, 0.05);
          border: 1px solid rgba(94, 179, 214, 0.2);
          border-radius: 10px;
          opacity: 0;
          animation: fadeInUp 1.5s ease 0.6s forwards;
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }

        .quote-container::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(94, 179, 214, 0.1), transparent 50%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }

        .quote-container:hover::after {
          opacity: 1;
        }

        .quote {
          font-size: 1.2rem;
          line-height: 1.9;
          text-align: center;
          color: #000000;
          font-weight: 300;
        }

        .quote .highlight {
          color: #5eb3d6;
          font-weight: 400;
        }

        .bottle-container {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          perspective: 1000px;
          min-width: 400px;
          height: 600px;
          position: relative;
        }

        .bottle-stage {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .bottle-wrapper {
          position: relative;
          width: 400px;
          height: 500px;
          animation: float 6s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        .bottle-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 20px 40px rgba(94, 179, 214, 0.3));
          position: relative;
          z-index: 2;
        }

        .bottle-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, rgba(94, 179, 214, 0.3) 0%, rgba(94, 179, 214, 0.1) 50%, rgba(94, 179, 214, 0.3) 100%);
          border-radius: 50px 50px 30px 30px;
          position: relative;
          overflow: hidden;
        }

        .bottle-placeholder::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          animation: shimmer 3s infinite;
        }

        .bottle-glow {
          position: absolute;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, rgba(94, 179, 214, 0.4) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: pulse 3s ease-in-out infinite;
          z-index: 1;
        }

        .countdown {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          max-width: 700px;
          margin: 60px 0;
          opacity: 0;
          animation: fadeInUp 1.5s ease 0.9s forwards;
        }

        .countdown-item {
          text-align: center;
          padding: 30px 20px;
          background: rgba(94, 179, 214, 0.05);
          border: 1px solid rgba(94, 179, 214, 0.15);
          border-radius: 8px;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .countdown-item::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 0;
          background: rgba(94, 179, 214, 0.1);
          transition: height 0.4s ease;
        }

        .countdown-item:hover::before {
          height: 100%;
        }

        .countdown-item:hover {
          transform: translateY(-5px);
          border-color: #5eb3d6;
          box-shadow: 0 10px 30px rgba(94, 179, 214, 0.2);
        }

        .number {
          font-size: 3.5rem;
          font-weight: 300;
          display: block;
          color: #5eb3d6;
          position: relative;
          z-index: 1;
        }

        .label {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-top: 10px;
          opacity: 0.7;
          font-weight: 300;
          position: relative;
          z-index: 1;
        }

        .notify-section {
          margin: 50px 0;
          max-width: 600px;
          width: 100%;
          opacity: 0;
          animation: fadeInUp 1.5s ease 1.2s forwards;
        }

        .notify-section h3 {
          font-size: 1.3rem;
          margin-bottom: 25px;
          text-align: center;
          color: #5eb3d6;
          font-weight: 300;
          letter-spacing: 2px;
        }

        .input-group {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .input-group input {
          flex: 1;
          min-width: 280px;
          padding: 16px 25px;
          border: 1px solid rgba(94, 179, 214, 0.3);
          border-radius: 4px;
          background: rgba(94, 179, 214, 0.05);
          color: #e8f4f8;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
          font-weight: 300;
        }

        .input-group input:focus {
          border-color: #5eb3d6;
          background: rgba(94, 179, 214, 0.1);
          box-shadow: 0 0 20px rgba(94, 179, 214, 0.2);
        }

        .input-group input::placeholder {
          color: rgba(232, 244, 248, 0.4);
        }

        .submit-btn {
          padding: 16px 40px;
          border: 1px solid #5eb3d6;
          border-radius: 4px;
          background: rgba(94, 179, 214, 0.1);
          color: #5eb3d6;
          font-size: 1rem;
          font-weight: 400;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .submit-btn:hover {
          background: #5eb3d6;
          color: #0a1828;
          box-shadow: 0 5px 20px rgba(94, 179, 214, 0.4);
          transform: translateY(-2px);
        }

        .message {
          margin-top: 20px;
          text-align: center;
          font-size: 1rem;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .message.show {
          opacity: 1;
        }

        .contact-section {
          margin-top: 80px;
          opacity: 0;
          animation: fadeInUp 1.5s ease 1.5s forwards;
        }

        .contact-section h3 {
          font-size: 1.3rem;
          margin-bottom: 30px;
          text-align: center;
          color: #5eb3d6;
          font-weight: 300;
          letter-spacing: 2px;
        }

        .contact-items {
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 30px;
          background: rgba(94, 179, 214, 0.05);
          border: 1px solid rgba(94, 179, 214, 0.15);
          border-radius: 4px;
          transition: all 0.3s ease;
          font-weight: 300;
        }

        .contact-item:hover {
          border-color: #5eb3d6;
          background: rgba(94, 179, 214, 0.1);
          transform: translateX(5px);
        }

        .icon {
          font-size: 1.2rem;
          opacity: 0.8;
        }

        @media (max-width: 768px) {
          .logo {
            font-size: 2.5rem;
            letter-spacing: 10px;
          }

          .quote-container {
            padding: 30px 20px;
          }

          .quote {
            font-size: 1rem;
          }

          .countdown {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
          }

          .bottle-wrapper {
            width: 300px;
            height: 400px;
          }

          .number {
            font-size: 2.5rem;
          }

          .input-group {
            flex-direction: column;
          }

          .input-group input {
            min-width: 100%;
          }
        }
      `}</style>
    </>
  );
}