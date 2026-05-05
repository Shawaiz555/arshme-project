import { FiX } from 'react-icons/fi';
import { useUI } from '../../../context/UIContext';

const sizeData = [
  { size: 'XS',  uk: '6–8',   chest: '82–86',   waist: '62–66',  hips: '88–92',   length: '148' },
  { size: 'S',   uk: '8–10',  chest: '86–90',   waist: '66–70',  hips: '92–96',   length: '149' },
  { size: 'M',   uk: '10–12', chest: '90–94',   waist: '70–74',  hips: '96–100',  length: '150' },
  { size: 'L',   uk: '12–14', chest: '94–100',  waist: '74–80',  hips: '100–106', length: '151' },
  { size: 'XL',  uk: '14–16', chest: '100–106', waist: '80–86',  hips: '106–112', length: '152' },
  { size: 'XXL', uk: '16–18', chest: '106–114', waist: '86–94',  hips: '112–120', length: '153' },
];

const SizeGuideModal = () => {
  const { sizeGuideOpen, closeSizeGuide } = useUI();

  if (!sizeGuideOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={closeSizeGuide}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 10000,
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', padding: '1rem',
      }}
    >
      <div
        className="modal-scale"
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: '#fff', width: '100%',
          maxWidth: '680px', maxHeight: '88vh',
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #e5e5e5', flexShrink: 0,
        }}>
          <h2 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.25rem', fontWeight: 300,
            letterSpacing: '0.1em', color: '#1a1a1a',
          }}>Size Guide</h2>
          <button
            onClick={closeSizeGuide}
            aria-label="Close"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '0.25rem', color: '#1a1a1a',
              display: 'flex', alignItems: 'center',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div style={{ overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
            color: '#888888', lineHeight: 1.6,
          }}>
            All measurements are in centimetres. We recommend measuring over underwear.
          </p>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '420px', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e5e5e5' }}>
                  {['Size', 'UK', 'Chest', 'Waist', 'Hips', 'Length'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left',
                      fontFamily: '"Jost", sans-serif', fontSize: '0.6875rem',
                      letterSpacing: '0.22em', textTransform: 'uppercase',
                      color: '#888888', paddingBottom: '0.75rem',
                      paddingRight: '1rem', fontWeight: 500,
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeData.map((row, i) => (
                  <tr key={row.size} style={{
                    borderBottom: '1px solid #f0f0f0',
                    backgroundColor: i % 2 === 0 ? '#fff' : '#fafafa',
                  }}>
                    <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', fontWeight: 500, color: '#1a1a1a' }}>{row.size}</td>
                    <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{row.uk}</td>
                    <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{row.chest}</td>
                    <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{row.waist}</td>
                    <td style={{ padding: '0.75rem 1rem 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{row.hips}</td>
                    <td style={{ padding: '0.75rem 0 0.75rem 0', fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555' }}>{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tips */}
          <div style={{
            backgroundColor: '#f4f1ee',
            border: '1px solid #e5e5e5',
            padding: '1.25rem',
            display: 'flex', flexDirection: 'column', gap: '0.75rem',
          }}>
            <h3 style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
              fontWeight: 500, letterSpacing: '0.08em', color: '#1a1a1a',
            }}>How to Measure</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                ['Chest', 'Measure around the fullest part of your chest.'],
                ['Waist', 'Measure around your natural waistline.'],
                ['Hips',  'Measure around the fullest part of your hips.'],
                ['Length','Measured from shoulder to hem.'],
              ].map(([term, def]) => (
                <li key={term} style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555',
                }}>
                  <strong style={{ fontWeight: 500, color: '#1a1a1a' }}>{term}:</strong> {def}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
