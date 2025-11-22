import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

const Countdown = ({ targetDate, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState({});
  const timerRef = useRef(null);
  const hasCalledTimeUp = useRef(false);

  useEffect(() => {
    const countdownTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setTimeLeft(null);
        clearInterval(timerRef.current);
        if (!hasCalledTimeUp.current) {
          onTimeUp && onTimeUp();
          hasCalledTimeUp.current = true;
        }
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    timerRef.current = setInterval(countdownTimer, 1000);
    countdownTimer();

    return () => clearInterval(timerRef.current);
  }, [targetDate, onTimeUp]);

  useEffect(() => {
    if (timeLeft) {
      gsap.fromTo(
        ".countdown-item",
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, stagger: 0.15, ease: "elastic.out(1, 0.5)" }
      );
    }
  }, [timeLeft]);

  if (timeLeft === null) {
    return null; // Hide timer when finished (wish messages will appear)
  }

  return (
    <div className="flex justify-center space-x-8 mt-16">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="countdown-item bg-gradient-to-tr from-purple-600 to-pink-500 rounded-xl shadow-lg w-28 h-36 flex flex-col justify-center items-center text-white font-bold"
        >
          <div className="text-7xl">{value}</div>
          <div className="uppercase tracking-wide text-sm mt-2">{unit}</div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
