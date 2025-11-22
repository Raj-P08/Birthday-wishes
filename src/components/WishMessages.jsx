import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';

const wishes = [
  { text: "Happy Birthday! 🎉", animationFrom: { x: -200, opacity: 0 } },
  { text: "Wishing you loads of happiness!", animationFrom: { x: 200, opacity: 0 } },
  { text: "Stay blessed and rock on! 🤘", animationFrom: { y: -200, opacity: 0 } },
  { text: "Have an amazing year ahead!", animationFrom: { y: 200, opacity: 0 } },
];

export default function WishMessages({ show }) {
  const [index, setIndex] = useState(0);
  const messageRef = useRef(null);

  useEffect(() => {
    if (show) {
      const animateIn = () => {
        gsap.fromTo(
          messageRef.current,
          wishes[index].animationFrom,
          { x: 0, y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );
      };

      const animateOut = () => {
        return gsap.to(messageRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power1.in",
          onComplete: () => {
            setIndex((prev) => (prev + 1) % wishes.length);
            animateIn();
          },
        });
      };

      animateIn();

      const interval = setInterval(() => {
        animateOut();
      }, 3500);

      return () => clearInterval(interval);
    }
  }, [show, index]);

  if (!show) return null;

  return (
    <div
      ref={messageRef}
      className="text-5xl text-yellow-300 font-extrabold text-center mt-12 px-6 py-4 bg-gradient-to-r from-purple-700 via-pink-700 to-red-700 rounded-lg shadow-lg max-w-4xl mx-auto"
      style={{ opacity: 0 }}
    >
      {wishes[index].text}
    </div>
  );
}
