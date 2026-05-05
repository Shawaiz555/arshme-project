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
    href: '/sale',
    highlight: true,
    megaMenu: {
      columns: [
        {
          title: 'VIEW ALL SALE',
          links: [
            { label: 'ABAYA SALE', href: '/sale/abayas' },
            { label: 'MAXI DRESSES SALE', href: '/sale/maxis' },
            { label: 'KIMONOS SALE', href: '/sale/kimonos' },
            { label: 'KAFTANS SALE', href: '/sale/kaftans' },
            { label: 'COATS & COVER-UPS SALE', href: '/sale/coats' },
            { label: 'CO-ORDS SALE', href: '/sale/coords' },
            { label: 'HIJABS SALE', href: '/sale/hijabs' },
            { label: 'MIDIS & TOPS SALE', href: '/sale/midis' },
            { label: 'TROUSERS & SKIRTS SALE', href: '/sale/trousers' },
            { label: 'SLIP DRESSES SALE', href: '/sale/slips' },
          ],
        },
        {
          title: 'SHOP SALE BY SIZE',
          links: [
            { label: 'XXS (UK4-6)', href: '/sale?size=xxs' },
            { label: 'XS (UK 6-8)', href: '/sale?size=xs' },
            { label: 'S (UK 10-12)', href: '/sale?size=s' },
            { label: 'M (UK 14-16)', href: '/sale?size=m' },
            { label: 'L (UK 18-20)', href: '/sale?size=l' },
            { label: 'XL (UK 22-24)', href: '/sale?size=xl' },
            { label: 'XXL (UK 24-26)', href: '/sale?size=xxl' },
          ],
        },
      ],
      featured: [
        {
          title: 'TRENDING ON <span style="color:#c41e3a">SALE</span>',
          cta: 'SHOP NOW',
          href: '/sale/trending',
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85',
        },
        {
          title: 'FINAL <span style="color:#c41e3a">SALE</span> UP TO 60% OFF',
          cta: 'SHOP NOW',
          href: '/sale/final',
          image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=85',
        },
      ],
    },
  },
  {
    label: 'NEW ARRIVALS',
    href: '/new-arrivals',
    megaMenu: {
      columns: [
        {
          title: 'ALL NEW IN',
          links: [
            { label: 'ABAYAS', href: '/new-arrivals/abayas' },
            { label: 'MAXI DRESSES', href: '/new-arrivals/maxis' },
            { label: 'OCCASION DRESSES', href: '/new-arrivals/occasion' },
            { label: 'KIMONOS', href: '/new-arrivals/kimonos' },
            { label: 'KAFTANS', href: '/new-arrivals/kaftans' },
            { label: 'HIJABS', href: '/new-arrivals/hijabs' },
            { label: 'SLIP DRESSES', href: '/new-arrivals/slips' },
            { label: 'EMBROIDERIES', href: '/new-arrivals/embroideries' },
            { label: 'TWO PIECE ABAYA SETS', href: '/new-arrivals/sets' },
            { label: 'OUTERWEAR', href: '/new-arrivals/outerwear' },
          ],
        },
      ],
      featured: [
        {
          title: 'The RSVP Edit',
          cta: 'SHOP NOW',
          href: '/rsvp-edit',
          image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=800&q=85',
        },
        {
          title: 'New Arrivals',
          cta: 'SHOP NOW',
          href: '/new-arrivals',
          image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=85',
        },
      ],
    },
  },
  {
    label: 'CLOTHING',
    href: '/abayas',
    megaMenu: {
      columns: [
        {
          title: 'ALL CLOTHING',
          links: [
            { label: 'ABAYAS', href: '/abayas' },
            { label: 'MAXI DRESSES', href: '/maxis' },
            { label: 'KAFTANS', href: '/kaftans' },
            { label: 'KIMONOS', href: '/kimonos' },
            { label: 'CO-ORD SETS', href: '/coords' },
            { label: 'SECOND SKIN', href: '/second-skin' },
            { label: 'SLIP DRESSES', href: '/slips' },
            { label: 'EMBROIDERIES', href: '/embroideries' },
            { label: 'COATS & COVER UPS', href: '/coats' },
            { label: 'MIDIS & TOPS', href: '/midis' },
            { label: 'PRAYER OUTFITS', href: '/prayer' },
            { label: 'SHIRT DRESSES', href: '/shirt-dresses' },
          ],
        },
        {
          title: 'WHAT TO WEAR',
          links: [
            { label: 'OCCASION DRESSES', href: '/occasion' },
            { label: 'VACATION', href: '/vacation' },
            { label: 'EVERYDAY LOOKS', href: '/everyday' },
            { label: 'WORKWEAR', href: '/workwear' },
            { label: 'HAJJ & UMRAH', href: '/hajj-umrah' },
            { label: 'ARSHMÉ HERITAGE COLLECTION', href: '/heritage' },
          ],
        },
      ],
      featured: [
        {
          title: 'Two Piece Abaya Sets',
          cta: 'SHOP NOW',
          href: '/abayas/sets',
          image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=85',
        },
        {
          title: 'Hajj & Umrah',
          cta: 'SHOP NOW',
          href: '/hajj-umrah',
          image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85',
        },
      ],
    },
  },
  {
    label: 'HIJABS',
    href: '/hijabs',
    megaMenu: {
      columns: [
        {
          title: 'VIEW ALL HIJABS',
          links: [
            { label: 'MODAL HIJABS', href: '/hijabs/modal' },
            { label: 'JERSEY HIJABS', href: '/hijabs/jersey' },
            { label: 'CHIFFON HIJABS', href: '/hijabs/chiffon' },
            { label: 'SILK HIJABS', href: '/hijabs/silk' },
            { label: 'INSTANT HIJABS', href: '/hijabs/instant' },
            { label: 'SQUARE SCARVES', href: '/hijabs/square' },
            { label: 'UNDERSCARVES', href: '/hijabs/underscarves' },
            { label: 'PRINTED HIJABS', href: '/hijabs/printed' },
          ],
        },
      ],
      featured: [
        {
          title: 'Premium Modals',
          cta: 'SHOP NOW',
          href: '/hijabs/modal',
          image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=85',
        },
        {
          title: 'The Linen Series',
          cta: 'SHOP NOW',
          href: '/hijabs/linen',
          image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4a5b?w=800&q=85',
        },
      ],
    },
  },
  {
    label: 'JOURNAL',
    href: '/journal',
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
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85',
    },
    {
      label: 'Sale Maxi Dresses',
      href: '/sale/maxis',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=85',
    },
    {
      label: 'Sale Occasion Dresses',
      href: '/sale/occasion',
      image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=800&q=85',
    },
    {
      label: 'Sale Open Abayas',
      href: '/sale/open-abayas',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=85',
    },
  ],

  discoverMore: [
    {
      label: 'Holiday Looks',
      href: '/holiday',
      image: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=800&q=85',
    },
    {
      label: 'Wedding Guest',
      href: '/wedding-guest',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=85',
    },
    {
      label: 'Everyday Looks',
      href: '/everyday',
      image: 'https://images.unsplash.com/photo-1551803091-e20673f15770?w=800&q=85',
    },
    {
      label: 'About Us',
      href: '/about',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85',
    },
  ],
};
