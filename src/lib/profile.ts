// Everything the site says about Khoiron lives here, so facts are edited in one place.
export const profile = {
  name: 'Khoiron Rois',
  role: 'Product Engineer',
  focus: 'Design · build · engineer · manage',
  base: 'Yogyakarta, Indonesia',
  tz: 'GMT+7',
  email: 'rois.khoiron@gmail.com',
  whatsapp: 'https://wa.me/6282334626354',
  whatsappLabel: '+62 823-3462-6354',
  links: {
    github: 'https://github.com/roiskhoiron',
    linkedin: 'https://www.linkedin.com/in/rois-khoiron/',
    youtube: 'https://www.youtube.com/@codingskuy/videos',
    instagram: 'https://www.instagram.com/codingskuy_/',
    experience: 'https://www.linkedin.com/in/rois-khoiron/details/experience/',
    projects: 'https://www.linkedin.com/in/rois-khoiron/details/projects/',
    certifications: 'https://www.linkedin.com/in/rois-khoiron/details/certifications/',
    recommendations: 'https://www.linkedin.com/in/rois-khoiron/details/recommendations/',
    codingschool: 'https://github.com/codingskuy/coding-school'
  },
  stack: ['Flutter', 'SwiftUI', 'Kotlin', 'Dart', 'TypeScript', 'Firebase'],
  intro:
    'A product engineer who designs, builds and ships products people use. 5+ years shipping iOS and Android with Flutter, SwiftUI and Kotlin, plus the backend systems and APIs behind them.'
};

/** `href` is the evidence behind each number. */
export const stats = [
  { href: profile.links.experience, n: '5+', label: 'Years engineering', note: 'Mobile (Flutter, SwiftUI, Kotlin) plus backend & APIs.' },
  { href: profile.links.projects, n: '22+', label: 'Projects delivered', note: 'End to end, mobile to backend.' },
  { href: profile.links.certifications, n: '33', label: 'Licenses & certificates', note: 'Professional skill certifications.' }
];

/** Products Khoiron worked on. The ones with a `need` are told as missions (need → what people can do → proof → my part);
 *  the first mission leads. Keep the three yellow Brighton icons apart when you reorder. `before` comes from Khoiron, told without blaming anyone or exposing internal data.
 *  `part` is Khoiron's own work: leave it out until it is confirmed, never guess it. Facts and numbers come from the public store pages
 *  (checked December 2026); `by` is the company that publishes the app;
 *  `aiAssisted` marks apps Khoiron says were built with AI assistance (shown as "Engineered with AI", not "AI engineer": that is a job title for building AI systems); no flag means nothing is claimed either way.
 *  `icon` is its real store icon in public/apps/, owned by that company. */
export type Product = { name: string; kind: string; by: string; need?: string; before?: string; now?: string; part?: string; aiAssisted?: boolean; text: string; proof: [string, string][]; note?: string; links: [string, string][]; icon: string };
export const products: Product[] = [
  { name: 'Brighton Chat', kind: 'Messaging', by: 'Brighton', icon: 'brighton-chat', aiAssisted: true,
    need: "Give Brighton's property agents their own place to talk.",
    before: "Agents shared property details and arranged co-listings on WhatsApp, outside the company's own systems.",
    now: "They message across levels and units, share listings from Brighton Real Estate and swap tips, with encryption and role-based access.",
    text: 'Chat, groups and a forum made for Brighton property agents.',
    proof: [['1K+', 'downloads'], ['4.9★', '140+ ratings']], note: 'Google Play, Dec 2026',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.brighton.chat'], ['App Store', 'https://apps.apple.com/id/app/brighton-chat/id6819132822']] },
  { name: 'Torcons Chat', kind: 'AI assistant', by: 'Torcons AI', icon: 'torcons',
    need: "Turn AI into an everyday helper.",
    now: "People ask questions, make images and think ideas through in one chat.",
    text: 'An everyday AI assistant for asking questions, making images and thinking ideas through.',
    proof: [['1K+', 'downloads'], ['4.1★', '30+ ratings']], note: 'Google Play, Dec 2026',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=ai.torcons.chat'], ['App Store', 'https://apps.apple.com/id/app/torcons/id6771310514']] },
  { name: 'Brighton Real Estate', kind: 'Property', by: 'Brighton', icon: 'brighton-real-estate',
    need: "Help people across Indonesia find a place and understand the cost.",
    now: "People search homes to buy or rent, then work out the mortgage in the same app.",
    text: 'Property search across Indonesia. People use it to buy, rent and work out a mortgage.',
    proof: [['100K+', 'downloads'], ['4.9★', '5,700+ ratings']], note: 'Google Play, Dec 2026',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.brightoncorporation'], ['App Store', 'https://apps.apple.com/id/app/brighton-real-estate/id1203280367']] },
  { name: 'Callink', kind: 'Team calls', by: 'PT Digital Sekuriti Indonesia', icon: 'callink',
    need: "Let a team message, call and share files in one place.",
    now: "Teams chat, make voice and video calls, and share files in the same app.",
    part: "Mobile architecture, plus the backend systems and APIs behind the app.",
    text: 'Team messaging, voice and video calls, and shared files in one place.',
    proof: [], links: [['Google Play', 'https://play.google.com/store/apps/details?id=chat.callink.id'], ['App Store', 'https://apps.apple.com/id/app/callink/id1551523355']] },
  { name: 'Bright Staff', kind: 'HR & finance', by: 'Brighton', icon: 'bright-staff',
    need: "Put attendance, payslips and contracts in one app.",
    before: "Staff at head office and branches in many cities sent dated, geotagged photos to HR on WhatsApp. Payslips and contracts were handled by hand.",
    now: "They record attendance in the app, and open their own payslips, yearly tax slips and contracts there.",
    text: 'The internal app for HR and finance at Brighton.',
    proof: [['500+', 'downloads']], note: 'Google Play, Dec 2026',
    links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.brighton.staff'], ['App Store', 'https://apps.apple.com/id/app/bright-staff/id1603758703']] },
  { name: 'Torcons Notes', kind: 'AI notes', by: 'Torcons AI', icon: 'torcons', aiAssisted: true,
    text: 'A notes app connected to Torcons Chat. Save and organise notes, and AI sums up the key points.',
    proof: [], note: 'Part of Torcons', links: [['Website', 'https://torcons.ai/id/']] },
  { name: 'AI Care', kind: 'Health', by: 'PT Atmatech Global Informatika', icon: 'ai-care',
    part: "Mobile architecture, plus the backend systems and APIs behind the app.",
    text: 'A health app where people describe their symptoms to an AI assistant.',
    proof: [], note: 'No longer listed on the App Store', links: [] }
];

export const missions = products.filter((p) => p.need);

export const principles = [
  ['Product-driven engineering', 'Understanding the why and the user problem before writing code.'],
  ['End-to-end scalability', 'Clean mobile codebases backed by reliable APIs — architectures that evolve with growth.'],
  ['AI-powered integration', 'Intelligent features that improve UX and decisions, bridging mobile with data science.'],
  ['System thinking', 'Performance, clean architecture and data-driven decisions.'],
  ['Cross-platform delivery', 'Flutter, SwiftUI, Kotlin — picking the stack the team can actually maintain.'],
  ['Constrained devices & real-time', 'Security, real-time transactions, BLE / USB / MQTT / FCM. Reliability over features.']
];

export const experience = [
  { date: 'Nov 2023 — Now', loc: 'Yogyakarta', role: 'Mobile Developer', company: 'Digital Sekuriti Indonesia',
    bullets: ['Secure, scalable mobile architecture in Flutter, SwiftUI and Kotlin', 'Backend systems & APIs for enterprise apps — AI Care and Callink', 'In production for enterprise users in health and messaging'],
    tags: ['Flutter', 'SwiftUI', 'Kotlin', 'Firebase', 'Security', 'Real-time'] },
  { date: 'Feb 2022 — Nov 2023', loc: 'South Jakarta', role: 'Mobile Developer — Product Bridge', company: 'Digital Sekuriti Indonesia',
    bullets: ['Bridged product and engineering: analysing specs and requests', 'Broke technical work down for the mobile team', 'Defined system architecture and database structure'],
    tags: ['Flutter', 'Kotlin', 'System design', 'APIs'] },
  { date: 'Jul 2024 — Jul 2025', loc: 'Bali', role: 'Coding Tutor — Edukoding', company: 'PT Bangun Inovasi Teknologi (BIT House)',
    bullets: ['Taught kids programming basics through games and web projects', 'Logic, algorithms, HTML / CSS / JS', 'Wrote materials and gave feedback'],
    tags: ['Teaching', 'JavaScript', 'Scratch'] },
  { date: 'Oct 2025 — Jan 2026', loc: 'Yogyakarta', role: 'Volunteer', company: 'JCH by Coding Collective', bullets: ['Community contribution'], tags: ['Community'] },
  { date: 'Apr 2023 — Present', loc: 'Remote · Virginia, USA', role: 'Contributor', company: 'SWUSHD Kitchens', bullets: ['Remote collaboration on a portfolio project'], tags: ['Remote', 'Product'] }
];

export const skills: [string, string[]][] = [
  ['Mobile', ['Flutter', 'SwiftUI', 'Kotlin', 'Dart', 'C++', 'TypeScript']],
  ['Backend & APIs', ['REST APIs', 'Firebase', 'Node.js', 'System design', 'Scalability']],
  ['AI & data', ['AI integration', 'Data science', 'Performance', 'Clean architecture']],
  ['Featured work', ['Torcons Chat', 'Brighton Chat', 'Bright Staff', 'Torcons Notes', 'Callink', 'AI Care', 'Brighton Real Estate', 'HappyExpress Logistics', 'Nikah Saja']],
  ['Tools', ['Git', 'Figma', 'IntelliJ', 'Rive']],
  ['Certifications', ['IDCamp', 'BEKRAF', 'Dicoding MADE', 'SQL Sololearn']]
];

export const recommendations = [
  { by: 'Arman Maulana', text: 'Rois is very kind, critical in a positive way, strong problem-solving, skilled technically.' },
  { by: 'Yosa Angela', text: 'Rois memastikan alur kerja jelas, komunikatif, semangat belajar hal baru.' }
];
