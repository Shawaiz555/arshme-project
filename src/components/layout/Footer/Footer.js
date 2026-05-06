import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-surface-warm py-16 px-[clamp(1rem,4vw,2rem)] border-t border-border">
      <div className="max-w-site mx-auto">
        <div className="footer-grid gap-10">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-heading text-[2.2rem] font-light tracking-widest text-text block mb-4"
            >
              ARSHMÉ
            </Link>
            <p className="font-body text-sm text-text-mid leading-relaxed max-w-[260px]">
              Elegance in every stitch. Discover premium craftsmanship and timeless designs tailored for the modern individual.
            </p>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-body text-xs font-bold tracking-widest uppercase text-text mb-4">CUSTOMER CARE</h3>
            <ul>
              {[['Gift Card','/gift-card'],['Size guide','/size-guide'],['Care & Repair','/care'],['Frequently asked questions','/faq'],['Contact us','/contact'],['Privacy policy','/privacy'],['Terms & conditions','/terms']].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="font-body text-sm text-text-mid block mb-2.5 transition-colors duration-200 hover:text-text"
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="font-body text-xs font-bold tracking-widest uppercase text-text mb-4">GET IN TOUCH</h3>
            <ul className="flex flex-col gap-4">
              {[
                { Icon: FiPhone, top: 'Call us Mon-Fri 10am-3pm', bottom: '+44 (0) 203 823 7768', href: 'tel:+442038237768' },
                { Icon: FaWhatsapp, top: 'Talk to us on Whatsapp', bottom: '+44 (0) 203 823 7768', href: 'https://wa.me/442038237768' },
                { Icon: FiMail, top: 'Email us', bottom: 'info@ARSHMÉ.com', href: 'mailto:info@ARSHMÉ.com' },
              ].map(({ Icon, top, bottom, href }) => (
                <li key={href} className="flex items-start gap-3">
                  <Icon size={14} className="mt-0.5 shrink-0 text-text-muted" />
                  <span className="font-body text-sm text-text-mid leading-relaxed">
                    {top}<br />
                    <Link
                      to={href}
                      className="text-text-mid transition-colors duration-200 hover:text-text"
                    >{bottom}</Link>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-body text-xs font-bold tracking-widest uppercase text-text mb-4">ABOUT US</h3>
            <ul>
              {[['Our story','/about'],['Visit us','/visit-us'],['Careers','/careers'],['Journal','/journal'],['Loyalty','/loyalty'],['Affiliates','/affiliates']].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="font-body text-sm text-text-mid block mb-2.5 transition-colors duration-200 hover:text-text"
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-body text-xs font-bold tracking-widest uppercase text-text mb-3">JOIN OUR COMMUNITY</h3>
            <p className="font-body text-sm text-text-mid leading-relaxed mb-4">
              Exclusive offers &amp; sneak peeks are reserved for those on our mailing list, plus enjoy 10% OFF your first order.
            </p>
            <form
              onSubmit={e => e.preventDefault()}
              className="flex h-[42px] mb-6"
            >
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL"
                className="flex-1 min-w-0 border border-border border-r-0 px-3 font-body text-xs tracking-wider bg-white outline-none"
              />
              <button
                type="submit"
                className="bg-black text-white font-body text-xs font-bold tracking-wider px-4 shrink-0 border-none cursor-pointer"
              >
                SIGN UP
              </button>
            </form>

            <h3 className="font-body text-xs font-bold tracking-widest uppercase text-text mb-3">FOLLOW US</h3>
            <div className="flex items-center gap-4">
              {[FiFacebook, FiInstagram, FiYoutube].map((Icon, i) => (
                <Link
                  key={i}
                  to="#"
                  className="text-text opacity-100 transition-opacity duration-200 hover:opacity-50"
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
