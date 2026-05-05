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
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: 'var(--announcement-h)',
      backgroundColor: '#1a1a1a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 901,
      overflow: 'hidden',
    }}>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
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
