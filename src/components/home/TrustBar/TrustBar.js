import {
  FiUsers, FiEdit3, FiSliders, FiHome, FiMonitor
} from 'react-icons/fi';

const items = [
  { Icon: FiUsers,   label: 'DIRECT TO CONSUMER' },
  { Icon: FiEdit3,   label: 'DESIGNED IN HOUSE' },
  { Icon: FiSliders, label: 'NO MASS PRODUCTION' },
  { Icon: FiHome,    label: 'SUPPORTING SMALL FACTORIES' },
  { Icon: FiMonitor, label: 'ONLINE & CONCESSIONS' },
];

const TrustBar = () => (
  <section style={{
    padding: '5rem clamp(1rem, 4vw, 2rem)',
    maxWidth: '1440px',
    margin: '0 auto',
  }}>
    <h2 style={{
      fontFamily: '"Jost", sans-serif',
      fontSize: '1.5rem',
      fontWeight: 600,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      textAlign: 'center',
      marginBottom: '2.5rem',
      color: '#1a1a1a',
    }}>
      HOW WE DO IT
    </h2>
    <div className="trust-grid" style={{ gap: '2rem' }}>
      {items.map(({ Icon, label }) => (
        <div key={label} style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          textAlign: 'center',
        }}>
          <Icon size={42} strokeWidth={1.2} />
          <span style={{
            fontFamily: '"Jost", sans-serif',
            fontSize: '0.75rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#1a1a1a',
          }}>
            {label}
          </span>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBar;
