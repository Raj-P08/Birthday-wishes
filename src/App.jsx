import { useState } from 'react';
import Countdown from './components/Countdown';
import WishMessages from './components/WishMessages';

export default function App() {
  const birthday = new Date(2025, 10, 22, 17, 10).getTime();
  const [isTimeUp, setIsTimeUp] = useState(false);

  const handleTimeUp = () => {
    setIsTimeUp(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 flex flex-col items-center justify-center text-white px-4">
      <Countdown targetDate={birthday} onTimeUp={handleTimeUp} />
      <WishMessages show={isTimeUp} />
    </div>
  );
}
