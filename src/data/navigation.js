export const announcementMessages = [
  'Shop Mid-Season Sale — Up to 50% Off',
  'Free UK Delivery on orders over £120',
  'Order by 1PM for next day delivery',
  'Enjoy 10% off your first order',
];

export const navLinks = [
  {
    label: 'OUR STORY',
    href: '/about',
    megaMenu: null,
  },
  {
    label: 'SHOP',
    href: '/products',
    megaMenu: null,
  },
  {
    label: 'MID SEASON SALE',
    href: '/products',
    highlight: true,
    megaMenu: {
      columns: [
        {
          title: 'VIEW ALL SALE',
          links: [
            { label: 'ABAYA SALE', href: '/products' },
            { label: 'MAXI DRESSES SALE', href: '/products' },
            { label: 'KIMONOS SALE', href: '/products' },
            { label: 'KAFTANS SALE', href: '/products' },
            { label: 'COATS & COVER-UPS SALE', href: '/products' },
            { label: 'CO-ORDS SALE', href: '/products' },
            { label: 'HIJABS SALE', href: '/products' },
            { label: 'MIDIS & TOPS SALE', href: '/products' },
            { label: 'TROUSERS & SKIRTS SALE', href: '/products' },
            { label: 'SLIP DRESSES SALE', href: '/products' },
          ],
        },
        {
          title: 'SHOP SALE BY SIZE',
          links: [
            { label: 'XXS (UK4-6)', href: '/products' },
            { label: 'XS (UK 6-8)', href: '/products' },
            { label: 'S (UK 10-12)', href: '/products' },
            { label: 'M (UK 14-16)', href: '/products' },
            { label: 'L (UK 18-20)', href: '/products' },
            { label: 'XL (UK 22-24)', href: '/products' },
            { label: 'XXL (UK 24-26)', href: '/products' },
          ],
        },
      ],
      featured: [
        {
          title: 'TRENDING ON <span style="color:#c41e3a">SALE</span>',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya1.png',
        },
        {
          title: 'FINAL <span style="color:#c41e3a">SALE</span> UP TO 60% OFF',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/Abaya2.png',
        },
      ],
    },
  },
  {
    label: 'NEW ARRIVALS',
    href: '/products',
    megaMenu: {
      columns: [
        {
          title: 'ALL NEW IN',
          links: [
            { label: 'ABAYAS', href: '/products' },
            { label: 'MAXI DRESSES', href: '/products' },
            { label: 'OCCASION DRESSES', href: '/products' },
            { label: 'KIMONOS', href: '/products' },
            { label: 'KAFTANS', href: '/products' },
            { label: 'HIJABS', href: '/products' },
            { label: 'SLIP DRESSES', href: '/products' },
            { label: 'EMBROIDERIES', href: '/products' },
            { label: 'TWO PIECE ABAYA SETS', href: '/products' },
            { label: 'OUTERWEAR', href: '/products' },
          ],
        },
      ],
      featured: [
        {
          title: 'The RSVP Edit',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya3.png',
        },
        {
          title: 'New Arrivals',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya4.png',
        },
      ],
    },
  },
  {
    label: 'CLOTHING',
    href: '/products',
    megaMenu: {
      columns: [
        {
          title: 'ALL CLOTHING',
          links: [
            { label: 'ABAYAS', href: '/products' },
            { label: 'MAXI DRESSES', href: '/products' },
            { label: 'KAFTANS', href: '/products' },
            { label: 'KIMONOS', href: '/products' },
            { label: 'CO-ORD SETS', href: '/products' },
            { label: 'SECOND SKIN', href: '/products' },
            { label: 'SLIP DRESSES', href: '/products' },
            { label: 'EMBROIDERIES', href: '/products' },
            { label: 'COATS & COVER UPS', href: '/products' },
            { label: 'MIDIS & TOPS', href: '/products' },
            { label: 'PRAYER OUTFITS', href: '/products' },
            { label: 'SHIRT DRESSES', href: '/products' },
          ],
        },
        {
          title: 'WHAT TO WEAR',
          links: [
            { label: 'OCCASION DRESSES', href: '/products' },
            { label: 'VACATION', href: '/products' },
            { label: 'EVERYDAY LOOKS', href: '/products' },
            { label: 'WORKWEAR', href: '/products' },
            { label: 'HAJJ & UMRAH', href: '/products' },
            { label: 'ARSHMÉ HERITAGE COLLECTION', href: '/products' },
          ],
        },
      ],
      featured: [
        {
          title: 'Two Piece Abaya Sets',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya5.png',
        },
        {
          title: 'Hajj & Umrah',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya6.png',
        },
      ],
    },
  },
  {
    label: 'HIJABS',
    href: '/products',
    megaMenu: {
      columns: [
        {
          title: 'VIEW ALL HIJABS',
          links: [
            { label: 'MODAL HIJABS', href: '/products' },
            { label: 'JERSEY HIJABS', href: '/products' },
            { label: 'CHIFFON HIJABS', href: '/products' },
            { label: 'SILK HIJABS', href: '/products' },
            { label: 'INSTANT HIJABS', href: '/products' },
            { label: 'SQUARE SCARVES', href: '/products' },
            { label: 'UNDERSCARVES', href: '/products' },
            { label: 'PRINTED HIJABS', href: '/products' },
          ],
        },
      ],
      featured: [
        {
          title: 'Premium Modals',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya7.png',
        },
        {
          title: 'The Linen Series',
          cta: 'SHOP NOW',
          href: '/products',
          image: '/assets/images/abaya8.png',
        },
      ],
    },
  },
  {
    label: 'JOURNAL',
    href: '/products',
    megaMenu: null,
  },
];

export const regions = [
  { code: 'UK', label: 'United Kingdom', currency: '£' },
  { code: 'PK', label: 'Pakistan', currency: 'pkr' },
];

export const trustItems = [
  {
    title: 'Easy Returns',
    subtitle: 'Easy paperless returns & free exchanges',
  },
  {
    title: 'Worldwide Delivery',
    subtitle: 'We deliver quickly, no matter where you are',
  },
  {
    title: 'Made With Love Since 2009',
    subtitle: 'Modesty at the heart of every design',
  },
];

/* ─── All images: abayas & modest dresses only ──────── */
export const homepageSections = {
  saleCategories: [
    {
      label: 'Sale Abayas',
      href: '/sale/abayas',
      image: '/assets/images/abaya1.png',
    },
    {
      label: 'Sale Maxi Dresses',
      href: '/sale/maxis',
      image: '/assets/images/abaya2.png',
    },
    {
      label: 'Sale Occasion Dresses',
      href: '/sale/occasion',
      image: '/assets/images/abaya3.png',
    },
    {
      label: 'Sale Open Abayas',
      href: '/sale/open-abayas',
      image: '/assets/images/abaya4.png',
    },
  ],

  discoverMore: [
    {
      label: 'Holiday Looks',
      href: '/holiday',
      image: '/assets/images/abaya1.png',
    },
    {
      label: 'Wedding Guest',
      href: '/wedding-guest',
      image: '/assets/images/abaya2.png',
    },
    {
      label: 'Everyday Looks',
      href: '/everyday',
      image: '/assets/images/abaya3.png',
    },
    {
      label: 'About Us',
      href: '/about',
      image: '/assets/images/abaya5.png',
    },
  ],
};
