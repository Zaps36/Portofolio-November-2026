/**
 * ============================================================================
 *  portfolioData.js — the single source of truth for ALL portfolio content.
 * ============================================================================
 *
 *  Every piece of text, every date, tag and external link shown in the
 *  isometric rooms, the info drawer, and the Quick CV View is read from here.
 *  Replace the placeholder values with your own career history; no component
 *  needs to be touched.
 *
 *  RULES
 *  - Keep the `id` of each room and each object unchanged. The ids are wired to
 *    the hand-drawn SVG props in src/components/isometric/.
 *  - Order rooms and entries chronologically (oldest first). The Quick CV View
 *    renders them in the order you write them.
 *  - `period` is free text, e.g. '2019', '2019 — 2021' or '2023 — Present'.
 *  - `links` is optional everywhere: [{ label: 'GitHub', href: 'https://…' }].
 *
 *  OBJECT SCHEMA
 *  {
 *    id:       string   // fixed, see note above
 *    label:    string   // short hover label floating above the object
 *    kicker:   string   // small mono category line in the drawer
 *    title:    string   // headline of the drawer
 *    period:   string   // overall time span shown under the headline
 *    summary:  string   // 1–3 sentence intro paragraph
 *    type:     'default' | 'contact' | 'directory'   // optional, default 'default'
 *    entries:  [{ title, org, period, description, tags: [], links: [] }]
 *    links:    [{ label, href }]   // optional object-level links
 *  }
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * PROFILE: used in the HUD, the Quick CV header, and the contact objects.
 * ------------------------------------------------------------------------- */
export const profile = {
  name: 'Arya Nugraha', // ← your full name
  role: 'Frontend Engineer & Creative Technologist', // ← your current title
  location: 'Bandung, Indonesia', // ← city, country
  email: 'hello@aryanugraha.dev', // ← where the mailbox form sends to
  website: 'https://aryanugraha.dev', // ← personal site (optional)
  summary:
    'Frontend engineer who builds calm, tactile interfaces. Six years of shipping product UI, design systems and playful web experiments for fintech, civic tech and creative studios.',
  // Put your PDF in /public and keep the relative path (works on GitHub Pages).
  cvUrl: './cv.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'Read.cv', href: 'https://read.cv/your-handle' },
  ],
};

/* ---------------------------------------------------------------------------
 * ROOMS: four connected spaces, each one chapter of the career journey.
 *
 * unlock: what opens the way to the NEXT room.
 *   { type: 'count',  count: 2 }              → inspect any N objects here
 *   { type: 'object', objectId: 'projector' } → inspect one specific object
 *   null                                      → last room, nothing to unlock
 * ------------------------------------------------------------------------- */
export const rooms = [
  /* ======================================================================
   * ROOM 01: THE STUDY CORNER · Foundations & Education
   * ==================================================================== */
  {
    id: 'study',
    number: '01',
    short: 'Study',
    name: 'The Study Corner',
    chapter: 'Foundations & Education',
    period: '2016 — 2021',
    intro: 'Morning light, a crowded bookshelf and the laptop where it all started.',
    unlock: {
      type: 'count',
      count: 2,
      hint: 'Inspect any 2 objects to open the door',
    },
    objects: [
      {
        id: 'bookshelf',
        label: 'Bookshelf',
        kicker: 'Academic Background',
        title: 'B.Sc. Informatics Engineering',
        period: '2017 — 2021',
        summary:
          'Four years studying computer science with a stubborn detour into human–computer interaction, typography and computer graphics.',
        entries: [
          {
            title: 'B.Sc. Informatics Engineering',
            org: 'Institut Teknologi Placeholder',
            period: '2017 — 2021',
            description:
              'GPA 3.78 / 4.00, cum laude. Thesis: "Reducing cognitive load in mobile banking forms through progressive disclosure", tested with 64 participants.',
            tags: ['HCI', 'Algorithms', 'Computer Graphics'],
          },
          {
            title: 'Exchange Semester: Interaction Design',
            org: 'Placeholder University of the Arts',
            period: '2019',
            description:
              'One semester of studio courses in interaction design and information graphics. First real critique sessions, and the start of a sketchbook habit.',
            tags: ['Interaction Design', 'Data Visualisation'],
          },
          {
            title: 'Teaching Assistant: Web Programming',
            org: 'Institut Teknologi Placeholder',
            period: '2020 — 2021',
            description:
              'Ran weekly labs for 120 second-year students and rewrote the HTML/CSS module around small, shippable exercises.',
            tags: ['Teaching', 'HTML', 'CSS', 'JavaScript'],
          },
        ],
      },
      {
        id: 'laptop',
        label: 'Vintage Laptop',
        kicker: 'First Code & First Project',
        title: 'From View Source to a Real Product',
        period: '2016 — 2019',
        summary:
          'A second-hand ThinkPad, a pirated copy of nothing (honestly) and a lot of View Source. This is where curiosity turned into shipping.',
        entries: [
          {
            title: 'First line of code',
            org: 'Personal homepage',
            period: '2016',
            description:
              'Hand-coded a fan page about Indonesian folk tales in Notepad. It had a marquee. It was perfect.',
            tags: ['HTML', 'CSS'],
          },
          {
            title: 'KosFinder: student housing search',
            org: 'First real project',
            period: '2018',
            description:
              'A map-based app that helped 2,000+ students find boarding houses near campus. Built with vanilla JS and Leaflet, hosted on a free tier that crashed every exam week.',
            tags: ['JavaScript', 'Leaflet', 'Firebase'],
            links: [
              { label: 'GitHub', href: 'https://github.com/your-handle/kosfinder' },
            ],
          },
          {
            title: 'Freelance landing pages',
            org: 'Local small businesses',
            period: '2018 — 2019',
            description:
              'Designed and built 11 sites for coffee shops, a batik studio and a wedding organiser. Learned to write invoices and to say "one revision round".',
            tags: ['Freelance', 'WordPress', 'Figma'],
          },
        ],
      },
      {
        id: 'pinboard',
        label: 'Cork Pinboard',
        kicker: 'Early Certifications & Organizations',
        title: 'Badges, Lanyards & Late-Night Committees',
        period: '2019 — 2021',
        summary:
          'The pinboard collects the certificates and student organizations that taught me how teams actually work.',
        entries: [
          {
            title: 'Head of Tech Division',
            org: 'Himpunan Mahasiswa Informatika',
            period: '2019 — 2020',
            description:
              'Led a team of 14 building the association website and event ticketing; ran monthly workshops on Git and web basics.',
            tags: ['Leadership', 'Mentoring'],
          },
          {
            title: 'Core Team: Web Lead',
            org: 'Google Developer Student Clubs (Placeholder Chapter)',
            period: '2020 — 2021',
            description:
              'Organized 9 study jams with 600+ total attendees and co-hosted the chapter’s first solution challenge.',
            tags: ['Community', 'Public Speaking'],
          },
          {
            title: 'Front-End Web Developer (Expert)',
            org: 'Dicoding Indonesia',
            period: '2020',
            description: 'Certification covering PWA, accessibility, testing and performance budgets.',
            tags: ['Certificate', 'PWA', 'Accessibility'],
            links: [{ label: 'Credential', href: 'https://www.dicoding.com/' }],
          },
          {
            title: 'Google UX Design Certificate',
            org: 'Coursera',
            period: '2021',
            description: 'Seven-course program on research, wireframing and usability testing.',
            tags: ['Certificate', 'UX Research'],
            links: [{ label: 'Credential', href: 'https://www.coursera.org/' }],
          },
        ],
      },
    ],
  },

  /* ======================================================================
   * ROOM 02: THE LAB · Experimentation & Skill Building
   * ==================================================================== */
  {
    id: 'lab',
    number: '02',
    short: 'Lab',
    name: 'The Lab',
    chapter: 'Experimentation & Skill Building',
    period: '2020 — 2023',
    intro: 'A workshop for half-finished prototypes, hackathon badges and sharpened tools.',
    unlock: {
      type: 'object',
      objectId: 'dual-monitor',
      hint: 'Inspect the Dual-Monitor Desk to extend the bridge',
    },
    objects: [
      {
        id: 'whiteboard',
        label: 'Whiteboard',
        kicker: 'Problem-Solving Process',
        title: 'Define → Sketch → Build → Test',
        period: 'The Method',
        summary:
          'Every project goes through the same four loops on the whiteboard. The loop that matters most is the arrow from Test back to Sketch.',
        entries: [
          {
            title: '01 · Define',
            period: 'Day 1',
            description:
              'Write the problem as one sentence a stranger understands. List who is hurt by it and how we will know it is fixed.',
            tags: ['Problem framing', 'Metrics'],
          },
          {
            title: '02 · Sketch',
            period: 'Day 1 — 2',
            description:
              'Paper first, then low-fi Figma. Three directions minimum, so the first idea never wins by default.',
            tags: ['Paper prototyping', 'Figma'],
          },
          {
            title: '03 · Build',
            period: 'Day 2 — 5',
            description:
              'The thinnest working slice, deployed on day one. Real data beats lorem ipsum in every review.',
            tags: ['Vertical slice', 'CI/CD'],
          },
          {
            title: '04 · Test & Iterate',
            period: 'Ongoing',
            description:
              'Five hallway tests per iteration, one metric per release. Anything that does not move the metric gets cut.',
            tags: ['Usability testing', 'A/B testing'],
          },
        ],
      },
      {
        id: 'dual-monitor',
        label: 'Dual-Monitor Desk',
        kicker: 'Exploratory Projects & Hackathons',
        title: 'Weekend Builds That Taught Me the Most',
        period: '2020 — 2023',
        summary:
          'Hackathons and side projects where I tried new tools under deadline pressure. A few won prizes; all of them taught something.',
        entries: [
          {
            title: 'FloodMap: 2nd place, Civic Hack Jakarta',
            org: '48-hour hackathon · team of 4',
            period: '2021',
            description:
              'Crowd-sourced flood reports on a live map with a WhatsApp bot for submissions. Adopted for a pilot by one sub-district office.',
            tags: ['React', 'Mapbox', 'Node.js', 'Twilio'],
            links: [
              { label: 'GitHub', href: 'https://github.com/your-handle/floodmap' },
              { label: 'Devpost', href: 'https://devpost.com/' },
            ],
          },
          {
            title: 'Gamelan.js: browser synth',
            org: 'Side project',
            period: '2022',
            description:
              'A Web Audio API instrument that recreates gamelan tunings (slendro and pelog). 1.2k GitHub stars and a workshop at a local music school.',
            tags: ['Web Audio API', 'TypeScript', 'Canvas'],
            links: [
              { label: 'Live Demo', href: 'https://your-handle.github.io/gamelan-js/' },
              { label: 'GitHub', href: 'https://github.com/your-handle/gamelan-js' },
            ],
          },
          {
            title: 'Best UX Award, FinTech Hackathon',
            org: 'Placeholder Bank × Startup Weekend',
            period: '2023',
            description:
              'A savings-goal app for gig workers built around irregular income. Pitched to a jury of 6 and won Best UX.',
            tags: ['React Native', 'Figma', 'Pitching'],
          },
        ],
      },
      {
        id: 'toolbox',
        label: 'Toolbox',
        kicker: 'Core Tech Stack & Tools',
        title: 'The Tools I Reach For Daily',
        period: 'Current stack',
        summary:
          'Sharpened over six years. I pick boring, well-documented tools for products and save the shiny ones for experiments.',
        entries: [
          {
            title: 'Languages',
            period: 'Daily',
            description: 'Typed by default, with plain JavaScript for quick sketches.',
            tags: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
          },
          {
            title: 'Frontend',
            period: 'Daily',
            description: 'Component-driven UIs, design systems and accessible patterns.',
            tags: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Storybook'],
          },
          {
            title: 'Creative & Graphics',
            period: 'Weekly',
            description: 'For interactive storytelling, data visualisation and playful details.',
            tags: ['SVG', 'Three.js', 'D3.js', 'Web Audio API', 'GSAP'],
          },
          {
            title: 'Tooling & Quality',
            period: 'Daily',
            description: 'Fast feedback loops and confident deploys.',
            tags: ['Git', 'Vitest', 'Playwright', 'GitHub Actions', 'Figma', 'Lighthouse'],
          },
        ],
      },
    ],
  },

  /* ======================================================================
   * ROOM 03: THE GALLERY OF MILESTONES · Major Achievements & Career
   * ==================================================================== */
  {
    id: 'gallery',
    number: '03',
    short: 'Gallery',
    name: 'The Gallery of Milestones',
    chapter: 'Major Achievements & Career',
    period: '2021 — Present',
    intro: 'Golden-hour light on the work I am proudest of.',
    unlock: {
      type: 'object',
      objectId: 'projector',
      hint: 'Inspect the Projector Screen to open the glass doors',
    },
    objects: [
      {
        id: 'trophy-cabinet',
        label: 'Display Cabinet',
        kicker: 'Awards & Publications',
        title: 'Recognition, Talks & Writing',
        period: '2021 — 2025',
        summary: 'Awards, conference talks and articles that came out of client and personal work.',
        entries: [
          {
            title: 'Awwwards Honorable Mention',
            org: 'Placeholder Coffee Co. microsite',
            period: '2022',
            description: 'Scroll-driven storytelling site for a specialty coffee roaster.',
            tags: ['Award', 'Motion Design'],
            links: [{ label: 'Awwwards', href: 'https://www.awwwards.com/' }],
          },
          {
            title: '"Calm Interfaces for Anxious Money"',
            org: 'Talk · JSConf Asia (placeholder)',
            period: '2023',
            description: 'A 25-minute talk on designing finance UIs that lower stress instead of adding urgency.',
            tags: ['Talk', 'Fintech UX'],
            links: [{ label: 'Slides', href: 'https://speakerdeck.com/' }],
          },
          {
            title: 'Designing Design Tokens That Survive Rebrands',
            org: 'Article · Smashing Magazine (placeholder)',
            period: '2024',
            description: 'Long-form article on token architecture, read 40k+ times.',
            tags: ['Publication', 'Design Systems'],
            links: [{ label: 'Read article', href: 'https://www.smashingmagazine.com/' }],
          },
          {
            title: 'Employee of the Year: Engineering',
            org: 'Placeholder Fintech',
            period: '2024',
            description: 'For leading the design-system migration across 4 product squads.',
            tags: ['Award', 'Leadership'],
          },
        ],
      },
      {
        id: 'projector',
        label: 'Projector Screen',
        kicker: 'Featured Case Studies',
        title: 'Selected Work',
        period: '2022 — 2025',
        summary:
          'Three projects with real constraints, real users and measurable outcomes. Each one has a live demo and source or a write-up.',
        entries: [
          {
            title: 'Dompet: Design System Migration',
            org: 'Placeholder Fintech · Lead Frontend',
            period: '2023 — 2024',
            description:
              'Unified 3 legacy UI kits into one token-based React system used by 4 squads. Cut UI bug reports by 38% and new-screen build time from 5 days to 2.',
            tags: ['React', 'TypeScript', 'Storybook', 'Design Tokens'],
            links: [
              { label: 'Live Demo', href: 'https://your-handle.github.io/dompet-ds/' },
              { label: 'GitHub', href: 'https://github.com/your-handle/dompet-ds' },
            ],
          },
          {
            title: 'Pasar Pagi: Farmers Market Ordering',
            org: 'Placeholder Studio · Frontend Engineer',
            period: '2022',
            description:
              'An offline-first PWA so 120 market vendors could take pre-orders on low-end Android phones. Works on 2G; first load is 48 KB.',
            tags: ['PWA', 'Preact', 'IndexedDB', 'Performance'],
            links: [
              { label: 'Live Demo', href: 'https://your-handle.github.io/pasar-pagi/' },
              { label: 'GitHub', href: 'https://github.com/your-handle/pasar-pagi' },
            ],
          },
          {
            title: 'Ruang Arsip: Interactive Museum Archive',
            org: 'Freelance · Creative Technologist',
            period: '2025',
            description:
              'An explorable isometric archive of 300 artefacts for a regional museum, with audio narration and full keyboard access.',
            tags: ['SVG', 'Framer Motion', 'Accessibility', 'Web Audio'],
            links: [
              { label: 'Live Demo', href: 'https://your-handle.github.io/ruang-arsip/' },
              { label: 'GitHub', href: 'https://github.com/your-handle/ruang-arsip' },
            ],
          },
        ],
      },
      {
        id: 'timeline',
        label: 'Wall Timeline',
        kicker: 'Work Experience & Roles',
        title: 'Where I Have Worked',
        period: '2021 — Present',
        summary:
          'From intern to lead, in four frames. The first four entries also appear as framed years on the gallery wall.',
        entries: [
          {
            title: 'Frontend Intern',
            org: 'Placeholder Studio, Bandung',
            period: '2021',
            description: 'Built marketing sites and internal tools; shipped my first production React app.',
            tags: ['React', 'Gatsby'],
          },
          {
            title: 'Frontend Engineer',
            org: 'Placeholder Studio, Bandung',
            period: '2022',
            description: 'Owned frontend for 6 client projects, introduced visual regression testing.',
            tags: ['Next.js', 'PWA', 'Testing'],
          },
          {
            title: 'Senior Frontend Engineer',
            org: 'Placeholder Fintech, Jakarta (remote)',
            period: '2023',
            description: 'Led the design-system squad; mentored 5 engineers; drove accessibility to WCAG 2.1 AA.',
            tags: ['Design Systems', 'Mentoring', 'a11y'],
          },
          {
            title: 'Creative Technologist Lead',
            org: 'Placeholder Fintech, Jakarta (remote)',
            period: '2025 — Present',
            description: 'Prototype new product ideas with motion, sound and data; bridge design and engineering.',
            tags: ['Prototyping', 'Motion', 'Leadership'],
          },
        ],
      },
    ],
  },

  /* ======================================================================
   * ROOM 04: THE ROOFTOP LOUNGE · Future & Connection
   * ==================================================================== */
  {
    id: 'lounge',
    number: '04',
    short: 'Lounge',
    name: 'The Rooftop Lounge',
    chapter: 'Future & Connection',
    period: 'Next',
    intro: 'Fresh air, two chairs and an open invitation.',
    unlock: null,
    objects: [
      {
        id: 'lounge-set',
        label: 'Coffee Table',
        kicker: 'Collaboration & Philosophy',
        title: 'How I Like to Work',
        period: 'Always',
        summary:
          'Pull up a chair. These are the principles I bring to every team, and what I am looking for next.',
        entries: [
          {
            title: 'Small, honest increments',
            description: 'Ship something real every week. Demos over decks, prototypes over opinions.',
            tags: ['Iteration'],
          },
          {
            title: 'Designers and engineers in one room',
            description: 'The best details are decided at the shared desk, not in a handoff file.',
            tags: ['Collaboration'],
          },
          {
            title: 'Accessibility is the baseline',
            description: 'Keyboard, screen reader and low-end devices are part of "done", not a later ticket.',
            tags: ['a11y', 'Performance'],
          },
          {
            title: 'What I am looking for next',
            period: '2026',
            description:
              'A product team building tools people use every day, where motion and craft are treated as part of the product rather than decoration.',
            tags: ['Open to work', 'Remote / Hybrid'],
          },
        ],
      },
      {
        id: 'mailbox',
        label: 'Mailbox',
        type: 'contact',
        kicker: 'Direct Contact',
        title: 'Send a Letter',
        period: 'Replies within 2 days',
        summary:
          'Write a few lines about your team or project. The form opens your email app with everything filled in; nothing is stored on a server.',
        entries: [],
      },
      {
        id: 'directory',
        label: 'Directory Stand',
        type: 'directory',
        kicker: 'CV & Profiles',
        title: 'Find Me Elsewhere',
        period: 'Updated Nov 2026',
        summary: 'Download the one-page CV or continue the conversation on LinkedIn and GitHub.',
        entries: [],
        // The first three labels are painted on the signpost arrows.
        links: [
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
          { label: 'GitHub', href: 'https://github.com/your-handle' },
          { label: 'CV.pdf', href: './cv.pdf' },
        ],
      },
    ],
  },
];

/** Total number of inspectable objects ("memories") across all rooms. */
export const TOTAL_MEMORIES = rooms.reduce((sum, room) => sum + room.objects.length, 0);
