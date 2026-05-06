import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLock, FiChevronDown, FiChevronUp, FiTruck, FiCheck, FiRefreshCcw, FiShield } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const SHIPPING_METHODS = [
  { id: 'standard', label: 'Standard Delivery', detail: '3–5 business days', price: 5.95 },
  { id: 'express', label: 'Express Delivery', detail: '1–2 business days', price: 12.95 },
];
const FREE_SHIPPING_THRESHOLD = 120;

const COUNTRIES = ['United Kingdom', 'Pakistan'];

/* ─── Main Page ─── */
const CheckoutPage = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: '', phone: '',
    firstName: '', lastName: '',
    address: '', address2: '', city: '', postcode: '', country: 'United Kingdom',
    cardNumber: '', cardExpiry: '', cardCvc: '', cardName: '',
  });
  const [shipping, setShipping] = useState('standard');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const shippingMethod = SHIPPING_METHODS.find(m => m.id === shipping);
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shippingMethod.price;
  const total = subtotal + shippingCost;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validateStep = (s) => {
    const e = {};
    if (s === 1) {
      if (!form.email) e.email = 'Required';
      if (!form.firstName) e.firstName = 'Required';
      if (!form.lastName) e.lastName = 'Required';
      if (!form.address) e.address = 'Required';
      if (!form.city) e.city = 'Required';
      if (!form.postcode) e.postcode = 'Required';
    }
    if (s === 3) {
      if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a valid card number';
      if (!form.cardExpiry) e.cardExpiry = 'Required';
      if (!form.cardCvc || form.cardCvc.length < 3) e.cardCvc = 'Invalid';
      if (!form.cardName) e.cardName = 'Required';
    }
    return e;
  };

  const nextStep = () => {
    const e = validateStep(step);
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateStep(3);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
    clearCart();
    setTimeout(() => navigate('/'), 4000);
  };

  const formatCard = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d;
  };

  /* ── Confirmation Screen ── */
  if (submitted) {
    return (
      <div
        className="min-h-screen bg-[#faf9f7] flex flex-col items-center justify-center gap-0"
        style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
      >
        <div className="max-w-[480px] w-full mx-auto px-8 py-12 text-center">
          {/* Animated check */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #444 100%)',
              boxShadow: '0 8px 32px rgba(26,26,26,0.18)',
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p className="font-body text-[0.7rem] tracking-[0.3em] uppercase text-text-muted mb-3">Order Confirmed</p>
          <h1
            className="font-heading font-light tracking-[0.08em] text-text mb-5 leading-snug"
            style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)' }}
          >
            Thank You,<br />{form.firstName || 'Dear Customer'}
          </h1>
          <p className="font-body text-sm text-[#666] leading-[1.8] mb-10">
            Your order has been placed and a confirmation email has been sent to{' '}
            <strong className="text-text">{form.email}</strong>.
            We'll notify you when your order ships.
          </p>
          <div className="flex gap-3 p-5 bg-white border border-border mb-8">
            {[
              { icon: FiTruck, text: 'Dispatched in 1–2 days' },
              { icon: FiRefreshCcw, text: '30-day free returns' },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className={`flex-1 flex flex-col items-center gap-2 p-3 ${text === 'Dispatched in 1–2 days' ? 'border-r border-border' : ''}`}
              >
                <Icon size={18} strokeWidth={1.5} className="text-text-muted" />
                <span className="font-body text-[0.7rem] tracking-[0.06em] text-[#666] text-center">{text}</span>
              </div>
            ))}
          </div>
          <p className="font-body text-[0.7rem] text-[#aaa] tracking-wide">Redirecting you home…</p>
        </div>
      </div>
    );
  }

  const STEPS = ['Details', 'Shipping', 'Payment'];

  return (
    <div className="min-h-screen bg-[#faf9f7]">

      {/* ── Top bar ── */}
      <div
        className="sticky top-0 z-50 bg-white border-b border-[#ebebeb]"
        style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
      >
        <div className="w-full mx-auto px-[clamp(1rem,4vw,2.5rem)] flex items-center justify-between h-16">
          <h1 className="font-heading text-xl font-light tracking-[0.25em] uppercase text-text">Checkout</h1>

          {/* Step dots — desktop */}
          <div className="desktop-steps flex items-center gap-0">
            {STEPS.map((s, i) => {
              const n = i + 1;
              const done = step > n;
              const active = step === n;
              return (
                <div key={s} className="flex items-center">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${done || active ? 'bg-text border-[1.5px] border-text' : 'bg-transparent border-[1.5px] border-[#ccc]'}`}
                    >
                      {done
                        ? <FiCheck size={13} strokeWidth={2} color="#fff" />
                        : <span className={`font-body text-[0.7rem] font-medium ${active ? 'text-white' : 'text-[#aaa]'}`}>{n}</span>
                      }
                    </div>
                    <span className={`font-body text-[0.6rem] tracking-wider uppercase ${active ? 'text-text font-semi' : done ? 'text-text-muted' : 'text-[#bbb]'}`}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className="w-12 h-px mx-2 mb-4 transition-colors duration-300"
                      style={{ backgroundColor: step > n ? '#1a1a1a' : '#e0e0e0' }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <form onSubmit={handleSubmit} noValidate>

        {/* Mobile summary toggle */}
        <div
          onClick={() => setSummaryOpen(o => !o)}
          className="mobile-summary-toggle hidden px-[clamp(1rem,4vw,2rem)] py-3.5 border-b border-border bg-[#f5f3f0] cursor-pointer items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span className="font-body text-[0.7rem] tracking-[0.18em] uppercase text-[#555]">
              {summaryOpen ? 'Hide summary' : 'Show order summary'}
            </span>
            {summaryOpen ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
          </div>
          <span className="font-heading text-[1.1rem] font-normal text-text">£{total.toFixed(2)}</span>
        </div>

        <div
          className="grid w-full mx-auto min-h-[calc(100vh-64px)] items-start"
          style={{ gridTemplateColumns: '1.1fr 0.9fr' }}
        >

          {/* ══ LEFT: Form ══ */}
          <div className="px-[clamp(1.5rem,5vw,3rem)] py-[clamp(2rem,5vw,3.5rem)] pb-24 border-r border-[#ebebeb]">

            {/* Step 1 */}
            {step === 1 && (
              <>
                <StepHeading number={1} title="Contact Information" />

                <FieldGroup>
                  <FloatInput label="Email address" type="email" value={form.email}
                    onChange={v => set('email', v)} error={errors.email} />
                  <FloatInput label="Phone (optional)" type="tel" value={form.phone}
                    onChange={v => set('phone', v)} />
                </FieldGroup>

                <SectionDivider label="Delivery Address" />

                <FieldGroup>
                  <div className="grid grid-cols-2 gap-3.5">
                    <FloatInput label="First name" value={form.firstName}
                      onChange={v => set('firstName', v)} error={errors.firstName} />
                    <FloatInput label="Last name" value={form.lastName}
                      onChange={v => set('lastName', v)} error={errors.lastName} />
                  </div>
                  <FloatInput label="Street address" value={form.address}
                    onChange={v => set('address', v)} error={errors.address} />
                  <FloatInput label="Apartment, suite, etc. (optional)" value={form.address2}
                    onChange={v => set('address2', v)} />
                  <div className="grid grid-cols-2 gap-3.5">
                    <FloatInput label="City" value={form.city}
                      onChange={v => set('city', v)} error={errors.city} />
                    <FloatInput label="Postcode" value={form.postcode}
                      onChange={v => set('postcode', v)} error={errors.postcode} />
                  </div>
                  <FloatSelect label="Country" value={form.country}
                    onChange={v => set('country', v)} options={COUNTRIES} />
                </FieldGroup>

                <StepButton onClick={nextStep} label="Continue to Shipping" />
                <BackLink to="/" label="Return to bag" />
              </>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <>
                <StepHeading number={2} title="Shipping Method" />

                <CompletedSummary
                  lines={[form.email, `${form.firstName} ${form.lastName}`, `${form.address}, ${form.city} ${form.postcode}`]}
                  onEdit={() => setStep(1)}
                />

                <FieldGroup>
                  {SHIPPING_METHODS.map(m => {
                    const isFree = subtotal >= FREE_SHIPPING_THRESHOLD && m.id === 'standard';
                    const active = shipping === m.id;
                    return (
                      <label
                        key={m.id}
                        className={`flex items-center gap-4 px-5 py-[1.125rem] border-[1.5px] cursor-pointer transition-all duration-200 rounded-sm ${active ? 'border-text bg-[#fcfbfa]' : 'border-[#e0e0e0] bg-white'}`}
                      >
                        {/* Custom radio */}
                        <div
                          className={`w-[18px] h-[18px] rounded-full shrink-0 flex items-center justify-center transition-all duration-200 border-[1.5px] ${active ? 'border-text' : 'border-[#ccc]'}`}
                        >
                          {active && <div className="w-2 h-2 rounded-full bg-text" />}
                        </div>
                        <input type="radio" name="shipping" value={m.id} checked={active}
                          onChange={() => setShipping(m.id)} className="hidden" />
                        <div className="flex-1">
                          <p className="font-body text-[0.825rem] font-medium text-text tracking-[0.04em]">{m.label}</p>
                          <p className="font-body text-xs text-[#999] tracking-[0.04em] mt-0.5">{m.detail}</p>
                        </div>
                        <span className={`font-body text-sm tracking-[0.04em] ${isFree ? 'font-semi text-[#1a7a4a]' : 'font-medium text-text'}`}>
                          {isFree ? 'FREE' : `£${m.price.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </FieldGroup>

                {freeShippingRemaining > 0 && (
                  <div className="mt-4 p-5 bg-white border border-border">
                    <div className="flex justify-between mb-2.5">
                      <span className="font-body text-[0.72rem] text-[#666] tracking-[0.05em]">
                        Add <strong className="text-text">£{freeShippingRemaining.toFixed(2)}</strong> more for free standard delivery
                      </span>
                      <span className="font-body text-[0.72rem] text-[#aaa]">{Math.round(freeShippingProgress)}%</span>
                    </div>
                    <div className="h-[3px] bg-border rounded-sm">
                      <div
                        className="h-full rounded-sm bg-text transition-[width] duration-[400ms] ease"
                        style={{ width: `${freeShippingProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                <StepButton onClick={nextStep} label="Continue to Payment" />
                <BackLink onClick={() => setStep(1)} label="Back to details" />
              </>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <>
                <StepHeading number={3} title="Payment" />

                <CompletedSummary
                  lines={[form.email, `${form.firstName} ${form.lastName}`, `${form.address}, ${form.city} ${form.postcode}`, `${shippingMethod.label} · ${shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}`]}
                  onEdit={() => setStep(1)}
                />

                {/* Card brand logos */}
                <div className="flex gap-2 mb-6">
                  {[
                    { name: 'VISA', bg: '#1a1f71', color: '#fff' },
                    { name: 'MC', bg: '#eb001b', color: '#fff' },
                    { name: 'AMEX', bg: '#007bc1', color: '#fff' },
                    { name: 'APPLE', bg: '#000', color: '#fff' },
                  ].map(b => (
                    <div
                      key={b.name}
                      className="h-7 px-2.5 rounded-sm flex items-center"
                      style={{ backgroundColor: b.bg }}
                    >
                      <span
                        className="font-body text-[0.6rem] tracking-[0.06em] font-bold"
                        style={{ color: b.color }}
                      >{b.name}</span>
                    </div>
                  ))}
                </div>

                <FieldGroup>
                  <FloatInput label="Card number" value={form.cardNumber}
                    onChange={v => set('cardNumber', formatCard(v))}
                    error={errors.cardNumber} maxLength={19}
                    placeholder="1234 5678 9012 3456" />
                  <div className="grid grid-cols-2 gap-3.5">
                    <FloatInput label="Expiry (MM/YY)" value={form.cardExpiry}
                      onChange={v => set('cardExpiry', formatExpiry(v))}
                      error={errors.cardExpiry} maxLength={5} />
                    <FloatInput label="CVC" value={form.cardCvc}
                      onChange={v => set('cardCvc', v.replace(/\D/g, '').slice(0, 4))}
                      error={errors.cardCvc} maxLength={4} />
                  </div>
                  <FloatInput label="Name on card" value={form.cardName}
                    onChange={v => set('cardName', v)} error={errors.cardName} />
                </FieldGroup>

                <div className="flex items-center gap-2 px-4 py-3.5 bg-[#f8f8f6] border border-border mt-1">
                  <FiShield size={13} strokeWidth={1.5} className="text-text-muted shrink-0" />
                  <span className="font-body text-[0.7rem] text-text-muted tracking-[0.04em] leading-relaxed">
                    Your payment is protected by 256-bit SSL encryption. We never store your card details.
                  </span>
                </div>

                {/* Place order */}
                <button
                  type="submit"
                  className="mt-8 w-full h-14 bg-text text-white font-body text-xs tracking-[0.28em] uppercase border-none cursor-pointer flex items-center justify-center gap-3 transition-colors duration-200 hover:bg-[#2d2d2d]"
                >
                  <FiLock size={13} strokeWidth={1.5} />
                  Place Order · £{total.toFixed(2)}
                </button>

                <p className="mt-4 text-center font-body text-[0.68rem] text-[#bbb] tracking-[0.04em] leading-relaxed">
                  By placing your order you agree to our{' '}
                  <Link to="/" className="text-text-muted underline-offset-[2px]">Terms</Link>
                  {' '}&amp;{' '}
                  <Link to="/" className="text-text-muted underline-offset-[2px]">Privacy Policy</Link>
                </p>

                <BackLink onClick={() => setStep(2)} label="Back to shipping" />
              </>
            )}
          </div>

          {/* ══ RIGHT: Order Summary ══ */}
          <div
            className={`${summaryOpen ? 'order-summary order-summary--open' : 'order-summary'} bg-[#f5f3f0] border-l border-[#ebebeb] overflow-y-auto`}
            style={{
              padding: 'clamp(2rem,4vw,3rem) clamp(1.25rem,3vw,2rem) 6rem',
              position: 'sticky',
              top: '64px',
              maxHeight: 'calc(100vh - 64px)',
            }}
          >

            <p className="font-heading text-lg font-normal tracking-[0.1em] text-text mb-7">Your Order</p>

            {/* Items list */}
            <div className="flex flex-col gap-5 mb-7">
              {items.length === 0 ? (
                <p className="font-body text-[0.825rem] text-[#aaa] italic">Your bag is empty.</p>
              ) : items.map((item, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="relative shrink-0">
                    <div className="w-[68px] h-[84px] overflow-hidden bg-[#ece9e4]">
                      <img
                        src={item.images?.[0] || item.image}
                        alt={item.name}
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <div className="absolute -top-[7px] -right-[7px] w-5 h-5 rounded-full bg-[#555] text-white font-body text-[0.62rem] font-semi flex items-center justify-center">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <p className="font-body text-[0.8rem] font-medium text-text tracking-[0.03em] overflow-hidden text-ellipsis whitespace-nowrap mb-1">
                      {item.name}
                    </p>
                    <p className="font-body text-[0.72rem] text-[#999] tracking-[0.04em]">Size: {item.selectedSize}</p>
                    {item.originalPrice && (
                      <p className="font-body text-[0.7rem] text-sale tracking-[0.04em] mt-0.5">Sale</p>
                    )}
                  </div>
                  <div className="text-right pt-0.5 shrink-0">
                    <p className="font-body text-sm font-medium text-text">£{(item.price * item.quantity).toFixed(2)}</p>
                    {item.quantity > 1 && (
                      <p className="font-body text-[0.68rem] text-[#bbb] mt-0.5">£{item.price.toFixed(2)} each</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="h-px bg-[#e0ddd8] mb-5" />

            {/* Totals */}
            <div className="flex flex-col gap-[0.7rem]">
              <TotalRow label="Subtotal" value={`£${subtotal.toFixed(2)}`} />
              <TotalRow
                label="Shipping"
                value={shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}
                green={shippingCost === 0}
              />
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#d5d2ce]">
              <span className="font-heading text-[1.1rem] font-normal tracking-[0.06em] text-text">Total</span>
              <span className="font-heading text-[1.4rem] font-normal tracking-[0.04em] text-text">£{total.toFixed(2)}</span>
            </div>

            {/* Trust row */}
            <div className="mt-8 pt-6 border-t border-[#e0ddd8] flex flex-col gap-3">
              {[
                { icon: FiShield, label: '256-bit SSL encryption' },
                { icon: FiRefreshCcw, label: '30-day free returns' },
                { icon: FiTruck, label: 'Free delivery over £120' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon size={13} strokeWidth={1.5} className="text-[#aaa] shrink-0" />
                  <span className="font-body text-[0.7rem] text-[#aaa] tracking-[0.06em]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>

      <style>{`
        @media (max-width: 820px) {
          form > div { grid-template-columns: 1fr !important; }
          .mobile-summary-toggle { display: flex !important; }
          .desktop-steps { display: none !important; }
          .order-summary {
            display: none !important;
            position: static !important;
            max-height: none !important;
            border-left: none !important;
            border-top: 1px solid #ebebeb;
          }
          .order-summary--open {
            display: block !important;
          }
        }
        a { text-decoration: none; }
      `}</style>
    </div>
  );
};

/* ─── Sub-components ─── */

const StepHeading = ({ number, title }) => (
  <div className="mb-7">
    <p className="font-body text-[0.62rem] tracking-[0.28em] uppercase text-[#aaa] mb-1.5">Step {number} of 3</p>
    <h2 className="font-heading text-xl font-light tracking-[0.06em] text-text">{title}</h2>
  </div>
);

const SectionDivider = ({ label }) => (
  <div className="flex items-center gap-4 my-7">
    <div className="flex-1 h-px bg-border" />
    <span className="font-body text-[0.62rem] tracking-widest uppercase text-[#bbb] whitespace-nowrap">{label}</span>
    <div className="flex-1 h-px bg-border" />
  </div>
);

const FieldGroup = ({ children }) => (
  <div className="flex flex-col gap-3.5 mb-1">{children}</div>
);

const CompletedSummary = ({ lines, onEdit }) => (
  <div className="flex justify-between items-start px-5 py-4 bg-white border border-border mb-7">
    <div className="flex flex-col gap-[3px]">
      {lines.filter(Boolean).map((l, i) => (
        <span
          key={i}
          className={`font-body tracking-[0.04em] ${i === 0 ? 'text-xs text-text-mid' : 'text-[0.72rem] text-[#aaa]'}`}
        >{l}</span>
      ))}
    </div>
    <button
      type="button"
      onClick={onEdit}
      className="font-body text-[0.68rem] tracking-[0.18em] uppercase text-text-muted bg-none border-none cursor-pointer underline underline-offset-[3px] whitespace-nowrap pt-0.5 shrink-0 transition-colors duration-200 hover:text-text"
    >Edit</button>
  </div>
);

const StepButton = ({ onClick, label }) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-8 w-full h-[54px] bg-text text-white font-body text-[0.72rem] tracking-[0.28em] uppercase border-none cursor-pointer transition-colors duration-200 hover:bg-[#2d2d2d]"
  >{label}</button>
);

const BackLink = ({ to, onClick, label }) => {
  const inner = (
    <span
      className="font-body text-[0.7rem] tracking-wider uppercase text-[#aaa] underline underline-offset-[3px] cursor-pointer transition-colors duration-200 inline-block mt-4 hover:text-text"
    >{label}</span>
  );
  return to
    ? <div className="text-center"><Link to={to}>{inner}</Link></div>
    : <div className="text-center" onClick={onClick}>{inner}</div>;
};

const FloatInput = ({ label, value, onChange, error, type = 'text', maxLength, placeholder }) => {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder={focused ? (placeholder || '') : ''}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full h-[52px] font-body text-sm text-text bg-white outline-none box-border transition-[border-color,padding] duration-150"
        style={{
          padding: filled || focused ? '18px 14px 6px' : '0 14px',
          border: `1px solid ${error ? '#c41e3a' : focused ? '#1a1a1a' : '#d8d5d0'}`,
        }}
      />
      <label
        className="absolute left-3.5 pointer-events-none transition-all duration-[180ms] ease font-body"
        style={{
          top: filled || focused ? '8px' : '50%',
          transform: filled || focused ? 'none' : 'translateY(-50%)',
          fontSize: filled || focused ? '0.6rem' : '0.8rem',
          letterSpacing: filled || focused ? '0.12em' : '0.04em',
          textTransform: filled || focused ? 'uppercase' : 'none',
          color: error ? '#c41e3a' : focused ? '#888' : '#bbb',
        }}
      >{label}</label>
      {error && (
        <span className="font-body text-[0.65rem] text-sale tracking-[0.04em] block mt-1">{error}</span>
      )}
    </div>
  );
};

const FloatSelect = ({ label, value, onChange, options }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div className="relative">
      <label className="absolute left-3.5 top-2 font-body text-[0.6rem] tracking-[0.12em] uppercase text-[#bbb] pointer-events-none z-[1]">
        {label}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full h-[52px] font-body text-sm text-text bg-white outline-none appearance-none cursor-pointer box-border transition-[border-color] duration-150"
        style={{
          padding: '18px 38px 6px 14px',
          border: `1px solid ${focused ? '#1a1a1a' : '#d8d5d0'}`,
          WebkitAppearance: 'none',
        }}
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <FiChevronDown
        size={13}
        strokeWidth={1.5}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#aaa]"
      />
    </div>
  );
};

const TotalRow = ({ label, value, accent, green }) => (
  <div className="flex justify-between items-center">
    <span className="font-body text-[0.78rem] text-[#777] tracking-[0.05em]">{label}</span>
    <span
      className={`font-body text-[0.825rem] font-medium tracking-[0.04em] ${accent ? 'text-sale' : green ? 'text-[#1a7a4a]' : 'text-text'}`}
    >{value}</span>
  </div>
);

export default CheckoutPage;
