import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const headingStyle = {
  fontFamily: '"Jost", sans-serif',
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: '#1a1a1a',
  marginBottom: '1rem',
};

const linkStyle = {
  fontFamily: '"Jost", sans-serif',
  fontSize: '0.875rem',
  color: '#555555',
  display: 'block',
  marginBottom: '0.625rem',
  transition: 'color 0.2s ease',
};

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#f4f1ee',
      padding: '4rem clamp(1rem, 4vw, 2rem)',
      borderTop: '1px solid #e5e5e5',
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div className="footer-grid" style={{ gap: '2.5rem' }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: '2.2rem',
              fontWeight: 300,
              letterSpacing: '0.22em',
              color: '#1a1a1a',
              display: 'block',
              marginBottom: '1rem',
            }}>
              ARSHMÉ
            </Link>
            <p style={{
              fontFamily: '"Jost", sans-serif',
              fontSize: '0.875rem',
              color: '#555555',
              lineHeight: 1.7,
              maxWidth: '260px',
            }}>
              Elegance in every stitch. Discover premium craftsmanship and timeless designs tailored for the modern individual.
            </p>
          </div>

          {/* Customer Care */}
          <div>
            <h3 style={headingStyle}>CUSTOMER CARE</h3>
            <ul>
              {[['Gift Card','/gift-card'],['Size guide','/size-guide'],['Care & Repair','/care'],['Frequently asked questions','/faq'],['Contact us','/contact'],['Privacy policy','/privacy'],['Terms & conditions','/terms']].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} style={linkStyle}
                    onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
                    onMouseLeave={e => e.currentTarget.style.color = '#555555'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 style={headingStyle}>GET IN TOUCH</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { Icon: FiPhone, top: 'Call us Mon-Fri 10am-3pm', bottom: '+44 (0) 203 823 7768', href: 'tel:+442038237768' },
                { Icon: FaWhatsapp, top: 'Talk to us on Whatsapp', bottom: '+44 (0) 203 823 7768', href: 'https://wa.me/442038237768' },
                { Icon: FiMail, top: 'Email us', bottom: 'info@ARSHMÉ.com', href: 'mailto:info@ARSHMÉ.com' },
              ].map(({ Icon, top, bottom, href }) => (
                <li key={href} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Icon size={14} style={{ marginTop: '2px', flexShrink: 0, color: '#888888' }} />
                  <span style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555', lineHeight: 1.6 }}>
                    {top}<br />
                    <Link to={href} style={{ color: '#555555' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
                      onMouseLeave={e => e.currentTarget.style.color = '#555555'}
                    >{bottom}</Link>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 style={headingStyle}>ABOUT US</h3>
            <ul>
              {[['Our story','/about'],['Visit us','/visit-us'],['Careers','/careers'],['Journal','/journal'],['Loyalty','/loyalty'],['Affiliates','/affiliates']].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} style={linkStyle}
                    onMouseEnter={e => e.currentTarget.style.color = '#1a1a1a'}
                    onMouseLeave={e => e.currentTarget.style.color = '#555555'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 style={headingStyle}>JOIN OUR COMMUNITY</h3>
            <p style={{ fontFamily: '"Jost", sans-serif', fontSize: '0.875rem', color: '#555555', lineHeight: 1.7, marginBottom: '1rem' }}>
              Exclusive offers &amp; sneak peeks are reserved for those on our mailing list, plus enjoy 10% OFF your first order.
            </p>
            <form
              onSubmit={e => e.preventDefault()}
              style={{ display: 'flex', height: '42px', marginBottom: '1.5rem' }}
            >
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL"
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: '1px solid #e5e5e5',
                  borderRight: 'none',
                  padding: '0 0.75rem',
                  fontFamily: '"Jost", sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  background: '#fff',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#000',
                  color: '#fff',
                  fontFamily: '"Jost", sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  padding: '0 1rem',
                  flexShrink: 0,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                SIGN UP
              </button>
            </form>

            <h3 style={{ ...headingStyle, marginBottom: '0.75rem' }}>FOLLOW US</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              {[FiFacebook, FiInstagram, FiYoutube].map((Icon, i) => (
                <Link key={i} to="#" style={{ color: '#1a1a1a', opacity: 1, transition: 'opacity 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.5'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
