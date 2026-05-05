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

  const [step, setStep] = useState(1); // 1=contact+address, 2=shipping, 3=payment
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
      <div style={{
        minHeight: '100vh', backgroundColor: '#faf9f7',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', gap: '0',
        paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))',
      }}>
        <div style={{
          maxWidth: '480px', width: '100%', margin: '0 auto',
          padding: '3rem 2rem', textAlign: 'center',
        }}>
          {/* Animated check */}
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #444 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 2rem',
            boxShadow: '0 8px 32px rgba(26,26,26,0.18)',
          }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: '#888', marginBottom: '0.75rem',
          }}>Order Confirmed</p>
          <h1 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(2rem, 5vw, 2.75rem)', fontWeight: 300,
            letterSpacing: '0.08em', color: '#1a1a1a',
            marginBottom: '1.25rem', lineHeight: 1.2,
          }}>Thank You,<br />{form.firstName || 'Dear Customer'}</h1>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
            color: '#666', lineHeight: 1.8, marginBottom: '2.5rem',
          }}>
            Your order has been placed and a confirmation email has been sent to{' '}
            <strong style={{ color: '#1a1a1a' }}>{form.email}</strong>.
            We'll notify you when your order ships.
          </p>
          <div style={{
            display: 'flex', gap: '0.75rem',
            padding: '1.25rem',
            backgroundColor: '#fff', border: '1px solid #e5e5e5',
            marginBottom: '2rem',
          }}>
            {[
              { icon: FiTruck, text: 'Dispatched in 1–2 days' },
              { icon: FiRefreshCcw, text: '30-day free returns' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: '0.5rem', padding: '0.75rem',
                borderRight: text === 'Dispatched in 1–2 days' ? '1px solid #e5e5e5' : 'none',
              }}>
                <Icon size={18} strokeWidth={1.5} style={{ color: '#888' }} />
                <span style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
                  letterSpacing: '0.06em', color: '#666', textAlign: 'center',
                }}>{text}</span>
              </div>
            ))}
          </div>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
            color: '#aaa', letterSpacing: '0.08em',
          }}>Redirecting you home…</p>
        </div>
      </div>
    );
  }

  /* ── Steps indicator labels ── */
  const STEPS = ['Details', 'Shipping', 'Payment'];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#faf9f7' }}>

      {/* ── Top bar ── */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        backgroundColor: '#fff',
        borderBottom: '1px solid #ebebeb',
        padding: 'calc(var(--announcement-h) + var(--navbar-h)) 0 0',
      }}>
        <div style={{
          maxWidth: '100%', margin: '0 auto',
          padding: '0 clamp(1rem, 4vw, 2.5rem)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '64px',
        }}>
          <h1 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.5rem', fontWeight: 300,
            letterSpacing: '0.25em', textTransform: 'uppercase', color: '#1a1a1a',
          }}>Checkout</h1>

          {/* Step dots — desktop */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0' }} className="desktop-steps">
            {STEPS.map((s, i) => {
              const n = i + 1;
              const done = step > n;
              const active = step === n;
              return (
                <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      backgroundColor: done || active ? '#1a1a1a' : 'transparent',
                      border: `1.5px solid ${done || active ? '#1a1a1a' : '#ccc'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.3s',
                    }}>
                      {done
                        ? <FiCheck size={13} strokeWidth={2} color="#fff" />
                        : <span style={{
                          fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
                          color: active ? '#fff' : '#aaa', fontWeight: 500,
                        }}>{n}</span>
                      }
                    </div>
                    <span style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.6rem',
                      letterSpacing: '0.15em', textTransform: 'uppercase',
                      color: active ? '#1a1a1a' : done ? '#888' : '#bbb',
                      fontWeight: active ? 600 : 400,
                    }}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div style={{
                      width: '48px', height: '1px', margin: '0 8px',
                      marginBottom: '16px',
                      backgroundColor: step > n ? '#1a1a1a' : '#e0e0e0',
                      transition: 'background-color 0.3s',
                    }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <form onSubmit={handleSubmit} noValidate>

        {/* Mobile summary toggle — inside form so it shares state scope */}
        <div
          onClick={() => setSummaryOpen(o => !o)}
          className="mobile-summary-toggle"
          style={{
            display: 'none',
            padding: '0.875rem clamp(1rem, 4vw, 2rem)',
            borderBottom: '1px solid #e5e5e5',
            backgroundColor: '#f5f3f0',
            cursor: 'pointer', alignItems: 'center', justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
              letterSpacing: '0.18em', textTransform: 'uppercase', color: '#555',
            }}>
              {summaryOpen ? 'Hide summary' : 'Show order summary'}
            </span>
            {summaryOpen ? <FiChevronUp size={13} /> : <FiChevronDown size={13} />}
          </div>
          <span style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '1.1rem', fontWeight: 400, color: '#1a1a1a',
          }}>£{total.toFixed(2)}</span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          maxWidth: '100%', margin: '0 auto',
          minHeight: 'calc(100vh - 64px)',
          alignItems: 'start',
        }}>

          {/* ══ LEFT: Form ══ */}
          <div style={{
            padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1.5rem, 5vw, 3rem) 6rem',
            borderRight: '1px solid #ebebeb',
          }}>

            {/* Step 1: Contact + Address */}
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
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
                    <FloatInput label="First name" value={form.firstName}
                      onChange={v => set('firstName', v)} error={errors.firstName} />
                    <FloatInput label="Last name" value={form.lastName}
                      onChange={v => set('lastName', v)} error={errors.lastName} />
                  </div>
                  <FloatInput label="Street address" value={form.address}
                    onChange={v => set('address', v)} error={errors.address} />
                  <FloatInput label="Apartment, suite, etc. (optional)" value={form.address2}
                    onChange={v => set('address2', v)} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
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

            {/* Step 2: Shipping */}
            {step === 2 && (
              <>
                <StepHeading number={2} title="Shipping Method" />

                {/* Completed info summary */}
                <CompletedSummary
                  lines={[form.email, `${form.firstName} ${form.lastName}`, `${form.address}, ${form.city} ${form.postcode}`]}
                  onEdit={() => setStep(1)}
                />

                <FieldGroup>
                  {SHIPPING_METHODS.map(m => {
                    const isFree = subtotal >= FREE_SHIPPING_THRESHOLD && m.id === 'standard';
                    const active = shipping === m.id;
                    return (
                      <label key={m.id} style={{
                        display: 'flex', alignItems: 'center', gap: '1rem',
                        padding: '1.125rem 1.25rem',
                        border: `1.5px solid ${active ? '#1a1a1a' : '#e0e0e0'}`,
                        backgroundColor: active ? '#fcfbfa' : '#fff',
                        cursor: 'pointer', transition: 'all 0.2s',
                        borderRadius: '2px',
                      }}>
                        {/* Custom radio */}
                        <div style={{
                          width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                          border: `1.5px solid ${active ? '#1a1a1a' : '#ccc'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all 0.2s',
                        }}>
                          {active && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#1a1a1a' }} />}
                        </div>
                        <input type="radio" name="shipping" value={m.id} checked={active}
                          onChange={() => setShipping(m.id)} style={{ display: 'none' }} />
                        <div style={{ flex: 1 }}>
                          <p style={{
                            fontFamily: '"Jost", sans-serif', fontSize: '0.825rem',
                            fontWeight: 500, color: '#1a1a1a', letterSpacing: '0.04em',
                          }}>{m.label}</p>
                          <p style={{
                            fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                            color: '#999', letterSpacing: '0.04em', marginTop: '2px',
                          }}>{m.detail}</p>
                        </div>
                        <span style={{
                          fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                          fontWeight: isFree ? 600 : 500, color: isFree ? '#1a7a4a' : '#1a1a1a',
                          letterSpacing: '0.04em',
                        }}>
                          {isFree ? 'FREE' : `£${m.price.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </FieldGroup>

                {freeShippingRemaining > 0 && (
                  <div style={{
                    marginTop: '1rem', padding: '1rem 1.25rem',
                    backgroundColor: '#fff', border: '1px solid #e5e5e5',
                  }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      marginBottom: '0.625rem',
                    }}>
                      <span style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.72rem',
                        color: '#666', letterSpacing: '0.05em',
                      }}>Add <strong style={{ color: '#1a1a1a' }}>£{freeShippingRemaining.toFixed(2)}</strong> more for free standard delivery</span>
                      <span style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.72rem',
                        color: '#aaa',
                      }}>{Math.round(freeShippingProgress)}%</span>
                    </div>
                    <div style={{ height: '3px', backgroundColor: '#e5e5e5', borderRadius: '2px' }}>
                      <div style={{
                        height: '100%', borderRadius: '2px',
                        width: `${freeShippingProgress}%`,
                        backgroundColor: '#1a1a1a',
                        transition: 'width 0.4s ease',
                      }} />
                    </div>
                  </div>
                )}

                <StepButton onClick={nextStep} label="Continue to Payment" />
                <BackLink onClick={() => setStep(1)} label="Back to details" />
              </>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <>
                <StepHeading number={3} title="Payment" />

                <CompletedSummary
                  lines={[form.email, `${form.firstName} ${form.lastName}`, `${form.address}, ${form.city} ${form.postcode}`, `${shippingMethod.label} · ${shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}`]}
                  onEdit={() => setStep(1)}
                />

                {/* Card brand logos row */}
                <div style={{
                  display: 'flex', gap: '0.5rem', marginBottom: '1.5rem',
                }}>
                  {[
                    { name: 'VISA', bg: '#1a1f71', color: '#fff' },
                    { name: 'MC', bg: '#eb001b', color: '#fff' },
                    { name: 'AMEX', bg: '#007bc1', color: '#fff' },
                    { name: 'APPLE', bg: '#000', color: '#fff' },
                  ].map(b => (
                    <div key={b.name} style={{
                      height: '28px', padding: '0 10px',
                      backgroundColor: b.bg, borderRadius: '3px',
                      display: 'flex', alignItems: 'center',
                    }}>
                      <span style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.6rem',
                        letterSpacing: '0.06em', color: b.color, fontWeight: 700,
                      }}>{b.name}</span>
                    </div>
                  ))}
                </div>

                {/* Card form */}
                <FieldGroup>
                  <FloatInput label="Card number" value={form.cardNumber}
                    onChange={v => set('cardNumber', formatCard(v))}
                    error={errors.cardNumber} maxLength={19}
                    placeholder="1234 5678 9012 3456" />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.875rem' }}>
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

                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.875rem 1rem',
                  backgroundColor: '#f8f8f6',
                  border: '1px solid #e5e5e5',
                  marginTop: '0.25rem',
                }}>
                  <FiShield size={13} strokeWidth={1.5} style={{ color: '#888', flexShrink: 0 }} />
                  <span style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
                    color: '#888', letterSpacing: '0.04em', lineHeight: 1.5,
                  }}>
                    Your payment is protected by 256-bit SSL encryption. We never store your card details.
                  </span>
                </div>

                {/* Place order */}
                <button
                  type="submit"
                  style={{
                    marginTop: '2rem', width: '100%', height: '56px',
                    backgroundColor: '#1a1a1a', color: '#fff',
                    fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
                    letterSpacing: '0.28em', textTransform: 'uppercase',
                    border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#2d2d2d'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1a1a1a'}
                >
                  <FiLock size={13} strokeWidth={1.5} />
                  Place Order · £{total.toFixed(2)}
                </button>

                <p style={{
                  marginTop: '1rem', textAlign: 'center',
                  fontFamily: '"Jost", sans-serif', fontSize: '0.68rem',
                  color: '#bbb', letterSpacing: '0.04em', lineHeight: 1.7,
                }}>
                  By placing your order you agree to our{' '}
                  <Link to="/" style={{ color: '#888', textUnderlineOffset: '2px' }}>Terms</Link>
                  {' '}&amp;{' '}
                  <Link to="/" style={{ color: '#888', textUnderlineOffset: '2px' }}>Privacy Policy</Link>
                </p>

                <BackLink onClick={() => setStep(2)} label="Back to shipping" />
              </>
            )}
          </div>

          {/* ══ RIGHT: Order Summary ══ */}
          <div
            className={summaryOpen ? 'order-summary order-summary--open' : 'order-summary'}
            style={{
              backgroundColor: '#f5f3f0',
              borderLeft: '1px solid #ebebeb',
              padding: 'clamp(2rem, 4vw, 3rem) clamp(1.25rem, 3vw, 2rem) 6rem',
              position: 'sticky', top: '64px',
              maxHeight: 'calc(100vh - 64px)',
              overflowY: 'auto',
            }}
          >

            <p style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '1.25rem', fontWeight: 400,
              letterSpacing: '0.1em', color: '#1a1a1a',
              marginBottom: '1.75rem',
            }}>Your Order</p>

            {/* Items list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.75rem' }}>
              {items.length === 0 ? (
                <p style={{
                  fontFamily: '"Jost", sans-serif', fontSize: '0.825rem',
                  color: '#aaa', fontStyle: 'italic',
                }}>Your bag is empty.</p>
              ) : items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.875rem', alignItems: 'flex-start' }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{
                      width: '68px', height: '84px', overflow: 'hidden',
                      backgroundColor: '#ece9e4',
                    }}>
                      <img
                        src={item.images?.[0] || item.image}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <div style={{
                      position: 'absolute', top: '-7px', right: '-7px',
                      width: '20px', height: '20px', borderRadius: '50%',
                      backgroundColor: '#555', color: '#fff',
                      fontFamily: '"Jost", sans-serif', fontSize: '0.62rem', fontWeight: 600,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{item.quantity}</div>
                  </div>
                  <div style={{ flex: 1, minWidth: 0, paddingTop: '2px' }}>
                    <p style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.8rem',
                      fontWeight: 500, color: '#1a1a1a', letterSpacing: '0.03em',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      marginBottom: '4px',
                    }}>{item.name}</p>
                    <p style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.72rem',
                      color: '#999', letterSpacing: '0.04em',
                    }}>Size: {item.selectedSize}</p>
                    {item.originalPrice && (
                      <p style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
                        color: '#c41e3a', letterSpacing: '0.04em', marginTop: '3px',
                      }}>Sale</p>
                    )}
                  </div>
                  <div style={{ textAlign: 'right', paddingTop: '2px', flexShrink: 0 }}>
                    <p style={{
                      fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
                      fontWeight: 500, color: '#1a1a1a',
                    }}>£{(item.price * item.quantity).toFixed(2)}</p>
                    {item.quantity > 1 && (
                      <p style={{
                        fontFamily: '"Jost", sans-serif', fontSize: '0.68rem',
                        color: '#bbb', marginTop: '2px',
                      }}>£{item.price.toFixed(2)} each</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ height: '1px', backgroundColor: '#e0ddd8', marginBottom: '1.25rem' }} />

            {/* Totals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TotalRow label="Subtotal" value={`£${subtotal.toFixed(2)}`} />
              <TotalRow
                label="Shipping"
                value={shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}
                green={shippingCost === 0}
              />
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginTop: '1rem', paddingTop: '1rem',
              borderTop: '1px solid #d5d2ce',
            }}>
              <span style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '1.1rem', fontWeight: 400,
                letterSpacing: '0.06em', color: '#1a1a1a',
              }}>Total</span>
              <span style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '1.4rem', fontWeight: 400,
                letterSpacing: '0.04em', color: '#1a1a1a',
              }}>£{total.toFixed(2)}</span>
            </div>

            {/* Trust row */}
            <div style={{
              marginTop: '2rem', paddingTop: '1.5rem',
              borderTop: '1px solid #e0ddd8',
              display: 'flex', flexDirection: 'column', gap: '0.75rem',
            }}>
              {[
                { icon: FiShield, label: '256-bit SSL encryption' },
                { icon: FiRefreshCcw, label: '30-day free returns' },
                { icon: FiTruck, label: 'Free delivery over £120' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                  <Icon size={13} strokeWidth={1.5} style={{ color: '#aaa', flexShrink: 0 }} />
                  <span style={{
                    fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
                    color: '#aaa', letterSpacing: '0.06em',
                  }}>{label}</span>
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
  <div style={{ marginBottom: '1.75rem' }}>
    <p style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.62rem',
      letterSpacing: '0.28em', textTransform: 'uppercase',
      color: '#aaa', marginBottom: '0.4rem',
    }}>Step {number} of 3</p>
    <h2 style={{
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontSize: '1.6rem', fontWeight: 300,
      letterSpacing: '0.06em', color: '#1a1a1a',
    }}>{title}</h2>
  </div>
);

const SectionDivider = ({ label }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '1rem',
    margin: '1.75rem 0 1.25rem',
  }}>
    <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e5e5' }} />
    <span style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.62rem',
      letterSpacing: '0.22em', textTransform: 'uppercase', color: '#bbb',
      whiteSpace: 'nowrap',
    }}>{label}</span>
    <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e5e5' }} />
  </div>
);

const FieldGroup = ({ children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '0.25rem' }}>
    {children}
  </div>
);

const CompletedSummary = ({ lines, onEdit }) => (
  <div style={{
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '1rem 1.25rem',
    backgroundColor: '#fff', border: '1px solid #e5e5e5',
    marginBottom: '1.75rem',
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
      {lines.filter(Boolean).map((l, i) => (
        <span key={i} style={{
          fontFamily: '"Jost", sans-serif',
          fontSize: i === 0 ? '0.75rem' : '0.72rem',
          color: i === 0 ? '#555' : '#aaa',
          letterSpacing: '0.04em',
        }}>{l}</span>
      ))}
    </div>
    <button type="button" onClick={onEdit} style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.68rem',
      letterSpacing: '0.18em', textTransform: 'uppercase',
      color: '#888', background: 'none', border: 'none', cursor: 'pointer',
      textDecoration: 'underline', textUnderlineOffset: '3px',
      whiteSpace: 'nowrap', paddingTop: '2px', flexShrink: 0,
      transition: 'color 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
      onMouseLeave={e => e.currentTarget.style.color = '#888'}
    >Edit</button>
  </div>
);

const StepButton = ({ onClick, label }) => (
  <button
    type="button" onClick={onClick}
    style={{
      marginTop: '2rem', width: '100%', height: '54px',
      backgroundColor: '#1a1a1a', color: '#fff',
      fontFamily: '"Jost", sans-serif', fontSize: '0.72rem',
      letterSpacing: '0.28em', textTransform: 'uppercase',
      border: 'none', cursor: 'pointer', transition: 'background-color 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#2d2d2d'}
    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1a1a1a'}
  >{label}</button>
);

const BackLink = ({ to, onClick, label }) => {
  const inner = (
    <span style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.7rem',
      letterSpacing: '0.15em', textTransform: 'uppercase',
      color: '#aaa', textDecoration: 'underline', textUnderlineOffset: '3px',
      cursor: 'pointer', transition: 'color 0.2s', display: 'inline-block',
      marginTop: '1rem',
    }}
      onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
      onMouseLeave={e => e.currentTarget.style.color = '#aaa'}
    >{label}</span>
  );
  return to
    ? <div style={{ textAlign: 'center' }}><Link to={to}>{inner}</Link></div>
    : <div style={{ textAlign: 'center' }} onClick={onClick}>{inner}</div>;
};

const FloatInput = ({ label, value, onChange, error, type = 'text', maxLength, placeholder }) => {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  return (
    <div style={{ position: 'relative' }}>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder={focused ? (placeholder || '') : ''}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', height: '52px',
          padding: filled || focused ? '18px 14px 6px' : '0 14px',
          fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
          color: '#1a1a1a', backgroundColor: '#fff',
          border: `1px solid ${error ? '#c41e3a' : focused ? '#1a1a1a' : '#d8d5d0'}`,
          outline: 'none', boxSizing: 'border-box',
          transition: 'border-color 0.15s, padding 0.15s',
        }}
      />
      <label style={{
        position: 'absolute',
        left: '14px',
        top: filled || focused ? '8px' : '50%',
        transform: filled || focused ? 'none' : 'translateY(-50%)',
        fontFamily: '"Jost", sans-serif',
        fontSize: filled || focused ? '0.6rem' : '0.8rem',
        letterSpacing: filled || focused ? '0.12em' : '0.04em',
        textTransform: filled || focused ? 'uppercase' : 'none',
        color: error ? '#c41e3a' : focused ? '#888' : '#bbb',
        pointerEvents: 'none',
        transition: 'all 0.18s ease',
      }}>{label}</label>
      {error && (
        <span style={{
          fontFamily: '"Jost", sans-serif', fontSize: '0.65rem',
          color: '#c41e3a', letterSpacing: '0.04em',
          display: 'block', marginTop: '4px',
        }}>{error}</span>
      )}
    </div>
  );
};

const FloatSelect = ({ label, value, onChange, options }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <label style={{
        position: 'absolute', left: '14px', top: '8px',
        fontFamily: '"Jost", sans-serif', fontSize: '0.6rem',
        letterSpacing: '0.12em', textTransform: 'uppercase', color: '#bbb',
        pointerEvents: 'none', zIndex: 1,
      }}>{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', height: '52px',
          padding: '18px 38px 6px 14px',
          fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
          color: '#1a1a1a', backgroundColor: '#fff',
          border: `1px solid ${focused ? '#1a1a1a' : '#d8d5d0'}`,
          outline: 'none', appearance: 'none', WebkitAppearance: 'none',
          cursor: 'pointer', boxSizing: 'border-box',
          transition: 'border-color 0.15s',
        }}
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <FiChevronDown size={13} strokeWidth={1.5} style={{
        position: 'absolute', right: '14px', top: '50%',
        transform: 'translateY(-50%)', pointerEvents: 'none', color: '#aaa',
      }} />
    </div>
  );
};

const TotalRow = ({ label, value, accent, green }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.78rem',
      color: '#777', letterSpacing: '0.05em',
    }}>{label}</span>
    <span style={{
      fontFamily: '"Jost", sans-serif', fontSize: '0.825rem',
      color: accent ? '#c41e3a' : green ? '#1a7a4a' : '#1a1a1a',
      fontWeight: 500, letterSpacing: '0.04em',
    }}>{value}</span>
  </div>
);

export default CheckoutPage;
