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
      className="modal-overlay fixed inset-0 bg-black/50 z-[10000] flex items-center justify-center p-4"
      onClick={closeSizeGuide}
    >
      <div
        className="modal-scale bg-white w-full max-w-[680px] max-h-[88vh] flex flex-col shadow-lg"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
          <h2 className="font-heading text-lg font-light tracking-[0.1em] text-text">Size Guide</h2>
          <button
            onClick={closeSizeGuide}
            aria-label="Close"
            className="bg-none border-none cursor-pointer p-1 text-text flex items-center transition-opacity duration-200 hover:opacity-50"
          >
            <FiX size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 flex flex-col gap-6">
          <p className="font-body text-sm text-text-muted leading-relaxed">
            All measurements are in centimetres. We recommend measuring over underwear.
          </p>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  {['Size', 'UK', 'Chest', 'Waist', 'Hips', 'Length'].map(h => (
                    <th
                      key={h}
                      className="text-left font-body text-[0.6875rem] tracking-widest uppercase text-text-muted pb-3 pr-4 font-medium"
                    >{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeData.map((row, i) => (
                  <tr
                    key={row.size}
                    className={`border-b border-[#f0f0f0] ${i % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}`}
                  >
                    <td className="py-3 pr-4 font-body text-sm font-medium text-text">{row.size}</td>
                    <td className="py-3 pr-4 font-body text-sm text-text-mid">{row.uk}</td>
                    <td className="py-3 pr-4 font-body text-sm text-text-mid">{row.chest}</td>
                    <td className="py-3 pr-4 font-body text-sm text-text-mid">{row.waist}</td>
                    <td className="py-3 pr-4 font-body text-sm text-text-mid">{row.hips}</td>
                    <td className="py-3 font-body text-sm text-text-mid">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tips */}
          <div className="bg-surface-warm border border-border p-5 flex flex-col gap-3">
            <h3 className="font-body text-sm font-medium tracking-wide text-text">How to Measure</h3>
            <ul className="flex flex-col gap-2">
              {[
                ['Chest', 'Measure around the fullest part of your chest.'],
                ['Waist', 'Measure around your natural waistline.'],
                ['Hips',  'Measure around the fullest part of your hips.'],
                ['Length','Measured from shoulder to hem.'],
              ].map(([term, def]) => (
                <li key={term} className="font-body text-sm text-text-mid">
                  <strong className="font-medium text-text">{term}:</strong> {def}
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
