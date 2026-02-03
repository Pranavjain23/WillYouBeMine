import React, { useState, useEffect } from "react";

const MarqueeProposal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sentences = [
    "You light up my world like no one else.",
    "Every moment with you feels like magic.",
    "My world begins and ends with you in it.",
    "You're the reason my heart beats faster.",
    "Life feels complete when you're around.",
    "I can't imagine my future without you.",
    "You're my sunshine on the darkest days.",
    "With you, every day is a blessing.",
    "You’re the missing piece that completes my heart.",
    "You make even ordinary moments feel extraordinary.",
    "You make my world brighter and happier.",
    "You're the dream I never want to wake up from.",
    "Will you be the love of my life forever?",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sentences.length);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={containerStyle}>
      <span key={currentIndex} className="soft-text">
        {sentences[currentIndex]}
      </span>

      <style>{`
        .soft-text {
          font-size: 2.7rem;
          line-height: 1.35;
          letter-spacing: 0.6px;
          color: #2f2f2f;
          animation: softInOut 5.2s ease-in-out;
          display: inline-block;
        }

        @keyframes softInOut {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          20% {
            opacity: 1;
            transform: translateY(0);
          }
          80% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
          }
        }
      `}</style>
    </div>
  );
};

const containerStyle = {
  minWidth: "60%",
  maxWidth: "75%",
  margin: "70px auto",
  padding: "22px 32px",
  borderRadius: "999px",
  background: "rgba(255, 255, 255, 0.7)",
  backdropFilter: "blur(8px)",
  boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  textAlign: "center",
};

export default MarqueeProposal;
