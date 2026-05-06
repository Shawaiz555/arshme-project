import { useState, useEffect } from 'react';
import { announcementMessages } from '../../../data/navigation';

const AnnouncementBar = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent(p => (p + 1) % announcementMessages.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[var(--announcement-h)] bg-[#1a1a1a] flex items-center justify-center z-[901] overflow-hidden">
      <div className="relative w-full h-full">
        {announcementMessages.map((msg, i) => (
          <span
            key={i}
            className={`announcement-msg${i === current ? ' is-in' : ''}`}
          >
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
