import { useState } from 'react';
import { Link } from 'react-router-dom';

const OurStoryPage = () => (
  <div
    className="text-text"
    style={{ paddingTop: 'calc(var(--announcement-h) + var(--navbar-h))' }}
  >

    {/* 1. HERO */}
    <section className="relative flex items-center justify-center overflow-hidden h-[90vh] min-h-[560px]">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/images/Hero1.jpg)', backgroundPosition: 'top center' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))' }}
      />
      <div className="relative z-[1] flex flex-col items-center text-center gap-5 px-[clamp(1rem,4vw,2rem)] max-w-[700px]">
        <p className="font-body text-xs tracking-widest uppercase text-white/80">
          ARSHMÉ Collection — Est. 2018
        </p>
        <h1
          className="font-heading font-light text-white leading-tight max-w-[18ch]"
          style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
        >
          Dressed in Purpose, Worn with Pride
        </h1>
        <p
          className="font-body text-white/80 leading-relaxed"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}
        >
          We set out to prove that modest fashion does not mean choosing between
          faith and elegance. Every piece we create is a quiet declaration that
          the two have always belonged together.
        </p>
      </div>
    </section>

    {/* 2. ORIGIN */}
    <section className="bg-bg py-24 px-[clamp(1rem,4vw,2rem)]">
      <div className="max-w-site mx-auto">
        <div
          className="grid gap-16 items-center"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}
        >
          <div className="overflow-hidden">
            <img
              src="/assets/images/Abaya2.png"
              alt="Founder sketching a design in the London studio"
              className="w-full h-full object-cover block"
            />
          </div>
          <div className="flex flex-col gap-5">
            <span className="font-body text-xs tracking-widest uppercase text-text-muted">
              Where it began
            </span>
            <h2
              className="font-heading font-light leading-snug text-text"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Born in London,<br /><em>Rooted in Heritage</em>
            </h2>
            <div className="story-divider" />
            <p className="font-body text-sm text-text-mid leading-[1.8]">
              ARSHMÉ began in 2018 in a small East London studio, founded by
              Nadia Hussain — a British-Pakistani designer who grew up between
              two cultures and found freedom in the space where they overlapped.
              She noticed that modest dressing had been reduced to afterthought
              sizing and muted palettes, and she refused to accept it.
            </p>
            <p className="font-body text-sm text-text-mid leading-[1.8]">
              The name ARSHMÉ — meaning luminous gold in Old Persian — was
              chosen deliberately. It speaks to the brand's belief that modesty
              is not dimming your light; it is choosing how you shine.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 3. VALUES */}
    <section className="bg-bg py-24 px-[clamp(1rem,4vw,2rem)]">
      <div className="max-w-site mx-auto">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-widest uppercase text-text mb-3">
            What drives us
          </p>
          <h2
            className="font-heading font-light text-text leading-snug"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
          >
            The Principles Behind Every Stitch
          </h2>
        </div>
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
        >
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
    <section className="bg-surface-warm py-24 px-[clamp(1rem,4vw,2rem)]">
      <div className="max-w-site mx-auto">
        <div
          className="grid gap-16 items-center"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}
        >
          <div className="flex flex-col gap-5">
            <span className="font-body text-xs tracking-widest uppercase text-text-muted">
              The craft
            </span>
            <h2
              className="font-heading font-light leading-snug text-text"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Slow Fashion,<br /><em>Thoughtfully Made</em>
            </h2>
            <div className="story-divider" />
            <p className="font-body text-sm text-text-mid leading-[1.8]">
              Each collection begins with a mood: a city, a season, a feeling.
              Fabrics are sourced first — we touch and drape before we sketch,
              because the cloth shapes the garment as much as the pattern does.
              Natural fibres, deadstock bolts, and ethically certified weaves
              form the backbone of every range.
            </p>
            <p className="font-body text-sm text-text-mid leading-[1.8]">
              Fittings are done on a diverse range of body types from size 6 to
              24. A garment that does not move beautifully across that spectrum
              goes back to the drawing board. Always.
            </p>
          </div>
          <div className="overflow-hidden">
            <img
              src="/assets/images/Abaya5.png"
              alt="A model in a flowing open abaya in the ARSHMÉ studio"
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </div>
    </section>

    {/* 5. CTA BANNER */}
    <section className="relative flex items-center justify-center overflow-hidden min-h-[550px]">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/images/Hero3.jpg)', backgroundPosition: 'top center' }}
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-[1] flex flex-col items-center text-center gap-5 px-[clamp(1rem,4vw,2rem)] max-w-[640px]">
        <h2
          className="font-heading font-light text-white leading-snug"
          style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
        >
          Wear the Collection That Wears Its Values
        </h2>
        <p className="font-body text-sm text-white/80 leading-relaxed">
          Every piece you choose supports independent design, ethical production,
          and a more thoughtful approach to fashion.
        </p>
        <CtaLink to="/products">Explore the Collection</CtaLink>
      </div>
    </section>

  </div>
);

const ValueCard = ({ num, title, body }) => (
  <div className="flex flex-col gap-4 p-10 bg-text rounded-[15px]">
    <span className="font-heading text-[1.875rem] font-light text-white/30">{num}</span>
    <h3 className="font-heading text-lg font-light text-white">{title}</h3>
    <p className="font-body text-sm text-white/60 leading-relaxed">{body}</p>
  </div>
);

const CtaLink = ({ to, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`font-body text-xs tracking-widest uppercase border border-white px-8 py-3 transition-[background-color,color] duration-200 inline-block ${hovered ? 'bg-white text-black' : 'text-white bg-transparent'}`}
    >
      {children}
    </Link>
  );
};

export default OurStoryPage;
