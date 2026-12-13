export const CATEGORIES = [
  'Electronics',
  'ID Cards',
  'Stationery',
  'Water Bottles',
  'Accessories',
  'Books',
  'Keys',
  'Other',
];

export const LOCATIONS = [
  'Academic Block',
  'Library',
  'Classroom Block',
  'Canteen area',
  'Hostel entrance',
  'Computer Lab',
  'Auditorium',
  'Sports Complex',
];

export const ITEM_STATUSES = ['Reported', 'Found', 'Claimed', 'Returned'];

/**
 * Generates a self-contained SVG data URI so demo item photos never break offline.
 */
export function makeSamplePhoto(title, bgHex, accentHex, glyphType) {
  const glyphs = {
    bottle: `<rect x="172" y="54" width="56" height="18" rx="5" fill="#101827"/>
             <rect x="160" y="74" width="80" height="132" rx="18" fill="${accentHex}"/>
             <rect x="160" y="122" width="80" height="32" fill="#14B8A6" opacity="0.85"/>`,
    notebook: `<rect x="132" y="54" width="136" height="152" rx="12" fill="${accentHex}"/>
               <rect x="148" y="54" width="12" height="152" fill="#1E3A8A"/>
               <rect x="176" y="92" width="72" height="12" rx="4" fill="#FFFFFF"/>
               <rect x="176" y="114" width="54" height="8" rx="4" fill="#DBEAFE"/>`,
    charger: `<rect x="158" y="64" width="84" height="72" rx="14" fill="#FFFFFF" stroke="#101827" stroke-width="4"/>
              <rect x="180" y="42" width="12" height="22" rx="3" fill="#64748B"/>
              <rect x="208" y="42" width="12" height="22" rx="3" fill="#64748B"/>
              <path d="M200 136 V178 C200 195 235 195 235 170" fill="none" stroke="${accentHex}" stroke-width="8" stroke-linecap="round"/>`,
    idcard: `<rect x="116" y="72" width="168" height="114" rx="14" fill="#FFFFFF" stroke="${accentHex}" stroke-width="4"/>
             <rect x="116" y="72" width="168" height="28" rx="10" fill="${accentHex}"/>
             <circle cx="154" cy="134" r="18" fill="#14B8A6"/>
             <rect x="186" y="120" width="78" height="10" rx="4" fill="#101827"/>
             <rect x="186" y="140" width="58" height="8" rx="4" fill="#94A3B8"/>`,
    umbrella: `<path d="M122 132 C122 82 156 56 200 56 C244 56 278 82 278 132 Z" fill="${accentHex}"/>
               <path d="M200 132 V186 C200 198 188 206 176 206 C165 206 158 198 158 188" fill="none" stroke="#101827" stroke-width="8" stroke-linecap="round"/>`,
    earphones: `<circle cx="156" cy="112" r="24" fill="${accentHex}"/>
                <circle cx="244" cy="112" r="24" fill="${accentHex}"/>
                <path d="M156 136 C156 184 200 184 200 206 M244 136 C244 184 200 184 200 206" fill="none" stroke="#101827" stroke-width="6" stroke-linecap="round"/>`,
    keys: `<circle cx="164" cy="114" r="30" fill="none" stroke="${accentHex}" stroke-width="10"/>
           <path d="M192 122 L256 168 M228 148 L216 164 M246 160 L234 176" stroke="#101827" stroke-width="9" stroke-linecap="round"/>`,
    book: `<rect x="128" y="60" width="144" height="140" rx="10" fill="${accentHex}"/>
           <rect x="142" y="60" width="16" height="140" fill="#0F766E"/>
           <rect x="172" y="88" width="80" height="14" rx="4" fill="#FFFFFF"/>
           <rect x="172" y="114" width="60" height="9" rx="4" fill="#CCFBF1"/>`,
    calculator: `<rect x="148" y="48" width="104" height="164" rx="14" fill="#101827"/>
                 <rect x="164" y="66" width="72" height="32" rx="6" fill="#CCFBF1"/>
                 <circle cx="174" cy="124" r="8" fill="${accentHex}"/>
                 <circle cx="200" cy="124" r="8" fill="${accentHex}"/>
                 <circle cx="226" cy="124" r="8" fill="#14B8A6"/>
                 <circle cx="174" cy="152" r="8" fill="#FFFFFF"/>
                 <circle cx="200" cy="152" r="8" fill="#FFFFFF"/>
                 <circle cx="226" cy="152" r="8" fill="#14B8A6"/>
                 <circle cx="174" cy="180" r="8" fill="#FFFFFF"/>
                 <circle cx="200" cy="180" r="8" fill="#FFFFFF"/>
                 <circle cx="226" cy="180" r="8" fill="#14B8A6"/>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">
    <rect width="400" height="260" fill="${bgHex}"/>
    <circle cx="200" cy="130" r="95" fill="#FFFFFF" opacity="0.55"/>
    ${glyphs[glyphType] || glyphs.bottle}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INITIAL_FOUND_ITEMS = [
  {
    id: 'demo-found-1',
    name: 'Black Water Bottle',
    category: 'Water Bottles',
    description:
      'Matte black stainless steel insulated bottle with a minor dent near the base. Found near the second-floor lecture hall.',
    location: 'Academic Block',
    date: '2026-12-05',
    time: '02:30 PM',
    image: makeSamplePhoto('Black Water Bottle', '#EFF6FF', '#101827', 'bottle'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #104',
  },
  {
    id: 'demo-found-2',
    name: 'Blue Notebook',
    category: 'Stationery',
    description:
      'A4 spiral-bound blue notebook with Design Thinking class notes inside. Left on reading table 4.',
    location: 'Library',
    date: '2026-12-05',
    time: '11:15 AM',
    image: makeSamplePhoto('Blue Notebook', '#EFF6FF', '#2563EB', 'notebook'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #112',
  },
  {
    id: 'demo-found-3',
    name: 'USB-C Charger',
    category: 'Electronics',
    description:
      'White 65W USB-C fast charger with braided cable wrapped around the adapter. Found plugged into wall socket in Room 204.',
    location: 'Classroom Block',
    date: '2026-12-04',
    time: '04:10 PM',
    image: makeSamplePhoto('USB-C Charger', '#F0FDFA', '#2563EB', 'charger'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #118',
  },
  {
    id: 'demo-found-4',
    name: 'Student ID Card',
    category: 'ID Cards',
    description:
      'Second-year engineering student ID card with blue lanyard. Personal details masked until ownership verification.',
    location: 'Canteen area',
    date: '2026-12-04',
    time: '01:20 PM',
    image: makeSamplePhoto('Student ID Card', '#EFF6FF', '#2563EB', 'idcard'),
    status: 'Claimed',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #121',
  },
  {
    id: 'demo-found-5',
    name: 'Black Umbrella',
    category: 'Accessories',
    description:
      'Compact foldable black umbrella with curved handle, left on the bench beside the main gate.',
    location: 'Hostel entrance',
    date: '2026-12-03',
    time: '05:45 PM',
    image: makeSamplePhoto('Black Umbrella', '#F1F5F9', '#101827', 'umbrella'),
    status: 'Found',
    isDemo: true,
    ownerOwned: true,
    finderAlias: 'You (Demo Profile)',
  },
  {
    id: 'demo-found-6',
    name: 'Wired Earphones',
    category: 'Electronics',
    description:
      'Dark grey in-ear wired earphones with 3.5mm jack found next to Workstation 14.',
    location: 'Computer Lab',
    date: '2026-12-03',
    time: '03:00 PM',
    image: makeSamplePhoto('Wired Earphones', '#F0FDFA', '#14B8A6', 'earphones'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #133',
  },
  {
    id: 'demo-found-7',
    name: 'Hostel Room Keychain',
    category: 'Keys',
    description:
      'Brass room key attached to a teal circular tag and small metal ring.',
    location: 'Hostel entrance',
    date: '2026-12-02',
    time: '08:40 AM',
    image: makeSamplePhoto('Hostel Room Keychain', '#F0FDFA', '#14B8A6', 'keys'),
    status: 'Returned',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #139',
  },
  {
    id: 'demo-found-8',
    name: 'Engineering Mathematics Book',
    category: 'Books',
    description:
      'Hardcover textbook with yellow sticky tabs inside. Found on the ground floor study desk.',
    location: 'Library',
    date: '2026-12-01',
    time: '06:00 PM',
    image: makeSamplePhoto('Engineering Mathematics Book', '#F0FDFA', '#14B8A6', 'book'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #145',
  },
  {
    id: 'demo-found-9',
    name: 'Scientific Calculator',
    category: 'Electronics',
    description:
      'Black scientific calculator with protective slide cover, found under row 3 seating.',
    location: 'Academic Block',
    date: '2026-12-01',
    time: '12:30 PM',
    image: makeSamplePhoto('Scientific Calculator', '#EFF6FF', '#2563EB', 'calculator'),
    status: 'Found',
    isDemo: true,
    ownerOwned: false,
    finderAlias: 'Student Finder #152',
  },
];

export const INITIAL_LOST_REPORTS = [
  {
    id: 'demo-lost-1',
    name: 'Silver Metal Pen Set',
    category: 'Stationery',
    description: 'Slim silver ballpoint pen in a dark blue pouch, likely left after morning tutorial.',
    location: 'Classroom Block',
    date: '2026-12-04',
    time: '10:30 AM',
    image: '',
    contactEmail: 'student.demo@campus.edu',
    status: 'Reported',
    isDemo: true,
    ownerOwned: true,
  },
];

export const INITIAL_PROFILE = {
  name: 'Alex Sharma (Demo Student)',
  email: 'student.demo@campus.edu',
  role: '2nd Year Hostel Student',
};
