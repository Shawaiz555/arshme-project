const BrandStatement = () => (
  <section style={{
    padding: '4rem clamp(1rem, 4vw, 2rem)',
    textAlign: 'center',
    borderBottom: '1px solid #e5e5e5',
  }}>
    <p style={{
      fontFamily: '"Jost", sans-serif',
      fontSize: '0.75rem',
      fontWeight: 400,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color: '#888888',
      display: 'block',
      marginBottom: '0.75rem',
    }}>
      Modest &amp; Timeless
    </p>
    <p style={{
      fontFamily: '"Cormorant Garamond", Georgia, serif',
      fontSize: 'clamp(1.75rem, 2vw, 2.75rem)',
      fontWeight: 300,
      fontStyle: 'italic',
      maxWidth: '640px',
      margin: '0 auto',
      lineHeight: 1.3,
      color: '#1a1a1a',
    }}>
      Designed in London, worn worldwide. Elegant silhouettes, ethically produced
      and a commitment to quality since 2009.
    </p>
  </section>
);

export default BrandStatement;
