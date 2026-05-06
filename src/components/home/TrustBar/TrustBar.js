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
  <section className="py-20 px-[clamp(1rem,4vw,2rem)] max-w-site mx-auto">
    <h2 className="font-body text-xl font-semi tracking-widest uppercase text-center mb-10 text-text">
      HOW WE DO IT
    </h2>
    <div className="trust-grid gap-8">
      {items.map(({ Icon, label }) => (
        <div key={label} className="flex flex-col items-center gap-4 text-center">
          <Icon size={42} strokeWidth={1.2} />
          <span className="font-body text-xs tracking-widest uppercase text-text">
            {label}
          </span>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBar;
