import { useState } from 'react';
import { Link } from 'react-router-dom';

const OurStoryPage = () => (
  <div style={{ color: '#1a1a1a', paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}>

    {/* 1. HERO */}
    <section style={{
      position: 'relative', display: 'flex', alignItems: 'center',
      justifyContent: 'center', overflow: 'hidden',
      height: '90vh', minHeight: '560px',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/assets/images/ClothingHero2.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
      }} />
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', gap: '1.25rem',
        padding: '0 clamp(1rem, 4vw, 2rem)', maxWidth: '700px',
      }}>
        <p style={{
          fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.8)',
        }}>
          ARSHMÉ Collection — Est. 2018
        </p>
        <h1 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: 'clamp(3.5rem, 7vw, 6rem)',
          fontWeight: 300, color: '#fff', lineHeight: 1.1, maxWidth: '18ch',
        }}>
          Dressed in Purpose, Worn with Pride
        </h1>
        <p style={{
          fontFamily: '"Jost", sans-serif',
          fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
          color: 'rgba(255,255,255,0.8)', lineHeight: 1.7,
        }}>
          We set out to prove that modest fashion does not mean choosing between
          faith and elegance. Every piece we create is a quiet declaration that
          the two have always belonged together.
        </p>
      </div>
    </section>

    {/* 2. ORIGIN */}
    <section style={{
      backgroundColor: '#f4efe7',
      padding: '6rem clamp(1rem, 4vw, 2rem)',
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem', alignItems: 'center',
        }}>
          <div style={{ overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=900&q=85"
              alt="Founder sketching a design in the London studio"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <span style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
              letterSpacing: '0.22em', textTransform: 'uppercase', color: '#888888',
            }}>
              Where it began
            </span>
            <h2 style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300, lineHeight: 1.2, color: '#1a1a1a',
            }}>
              Born in London,<br /><em>Rooted in Heritage</em>
            </h2>
            <div className="story-divider" />
            <p style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
              color: '#555555', lineHeight: 1.8,
            }}>
              ARSHMÉ began in 2018 in a small East London studio, founded by
              Nadia Hussain — a British-Pakistani designer who grew up between
              two cultures and found freedom in the space where they overlapped.
              She noticed that modest dressing had been reduced to afterthought
              sizing and muted palettes, and she refused to accept it.
            </p>
            <p style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
              color: '#555555', lineHeight: 1.8,
            }}>
              The name ARSHMÉ — meaning luminous gold in Old Persian — was
              chosen deliberately. It speaks to the brand's belief that modesty
              is not dimming your light; it is choosing how you shine.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 3. VALUES */}
    <section style={{
      backgroundColor: '#f4efe7',
      padding: '6rem clamp(1rem, 4vw, 2rem)',
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{
            fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#1a1a1a', marginBottom: '0.75rem',
          }}>
            What drives us
          </p>
          <h2 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            fontWeight: 300, color: '#1a1a1a', lineHeight: 1.2,
          }}>
            The Principles Behind Every Stitch
          </h2>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
        }}>
          {[
            { num: '01', title: 'Designed In-House', body: 'Every silhouette, fabric choice and detail is conceived in our London studio. No licensed prints, no outsourced aesthetics — only original design that tells our story.' },
            { num: '02', title: 'Direct to You', body: 'By cutting out the middleman we keep prices honest and quality uncompromised. What you pay for is craftsmanship, not markups.' },
            { num: '03', title: 'No Mass Production', body: 'We work in intentional runs. Limited quantities mean less waste, more care per garment, and pieces that remain genuinely special.' },
            { num: '04', title: 'Small Factory Partners', body: 'Our garments are made in family-run factories in the UK and Portugal where fair wages and safe conditions are non-negotiable requirements, not aspirations.' },
          ].map(({ num, title, body }) => (
            <ValueCard key={num} num={num} title={title} body={body} />
          ))}
        </div>
      </div>
    </section>

    {/* 4. CRAFT */}
    <section style={{
      backgroundColor: '#f4f1ee',
      padding: '6rem clamp(1rem, 4vw, 2rem)',
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <span style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
              letterSpacing: '0.22em', textTransform: 'uppercase', color: '#888888',
            }}>
              The craft
            </span>
            <h2 style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 300, lineHeight: 1.2, color: '#1a1a1a',
            }}>
              Slow Fashion,<br /><em>Thoughtfully Made</em>
            </h2>
            <div className="story-divider" />
            <p style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
              color: '#555555', lineHeight: 1.8,
            }}>
              Each collection begins with a mood: a city, a season, a feeling.
              Fabrics are sourced first — we touch and drape before we sketch,
              because the cloth shapes the garment as much as the pattern does.
              Natural fibres, deadstock bolts, and ethically certified weaves
              form the backbone of every range.
            </p>
            <p style={{
              fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
              color: '#555555', lineHeight: 1.8,
            }}>
              Fittings are done on a diverse range of body types from size 6 to
              24. A garment that does not move beautifully across that spectrum
              goes back to the drawing board. Always.
            </p>
          </div>
          <div style={{ overflow: 'hidden' }}>
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=85"
              alt="A model in a flowing open abaya in the ARSHMÉ studio"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </section>

    {/* 5. CTA BANNER */}
    <section style={{
      position: 'relative', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', minHeight: '550px',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/assets/images/ClothingHero2.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', gap: '1.25rem',
        padding: '0 clamp(1rem, 4vw, 2rem)', maxWidth: '640px',
      }}>
        <h2 style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: 'clamp(2rem, 3.5vw, 3rem)',
          fontWeight: 300, color: '#fff', lineHeight: 1.2,
        }}>
          Wear the Collection That Wears Its Values
        </h2>
        <p style={{
          fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
          color: 'rgba(255,255,255,0.8)', lineHeight: 1.7,
        }}>
          Every piece you choose supports independent design, ethical production,
          and a more thoughtful approach to fashion.
        </p>
        <CtaLink to="/products">Explore the Collection</CtaLink>
      </div>
    </section>

  </div>
);

const ValueCard = ({ num, title, body }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', gap: '1rem',
        padding: '2.5rem 1.5rem',
        backgroundColor: hovered ? '#1a1a1a' : '#1a1a1a',
        transition: 'background-color 0.2s ease',
        borderRadius: '15px',
      }}
    >
      <span style={{
        fontFamily: '"Cormorant Garamond", Georgia, serif',
        fontSize: '1.875rem', fontWeight: 300, color: 'rgba(255,255,255,0.3)',
      }}>{num}</span>
      <h3 style={{
        fontFamily: '"Cormorant Garamond", Georgia, serif',
        fontSize: '1.25rem', fontWeight: 300, color: '#fff',
      }}>{title}</h3>
      <p style={{
        fontFamily: '"Jost", sans-serif', fontSize: '0.875rem',
        color: 'rgba(255,255,255,0.6)', lineHeight: 1.7,
      }}>{body}</p>
    </div>
  );
};

const CtaLink = ({ to, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: '"Jost", sans-serif', fontSize: '0.75rem',
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: hovered ? '#000' : '#fff',
        backgroundColor: hovered ? '#fff' : 'transparent',
        border: '1px solid #fff',
        padding: '0.75rem 2rem',
        transition: 'background-color 0.2s ease, color 0.2s ease',
        display: 'inline-block',
      }}
    >
      {children}
    </Link>
  );
};

export default OurStoryPage;
