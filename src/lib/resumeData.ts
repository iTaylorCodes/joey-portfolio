// ─────────────────────────────────────────────────────────────────────────────
// Résumé content
//
// The words on the web résumé at /resume (src/app/(routes)/resume/page.tsx).
// It's written as plain text in a simple layout, so job-application systems
// that scan résumés can read it easily.
//
// IMPORTANT: the downloadable PDF (public/Joey-Taylor-UX-UI-Resume.pdf) is a
// separate file. It does NOT update itself when this file changes. After editing
// here, make a new PDF so the two match: open /resume in the local preview
// (npm run dev), print it to PDF on US Letter paper (the page's print styles
// hide the menu and buttons), check it fits on one page, and save it over
// public/Joey-Taylor-UX-UI-Resume.pdf with the same name.
//
// This site and its code are public, so keep contact details to the public
// email and city: no phone number or home address.
// ─────────────────────────────────────────────────────────────────────────────
export const resume = {
  // The short paragraph at the top of the résumé.
  summary: 'UX/UI designer and longtime World of Warcraft player focused on making complex information easier to find and use. Experienced in responsive web and mobile flows, interactive Figma prototypes, and translating user feedback into specific interface changes. Former customer-experience team leader.',
  // "Selected design projects", in order. Each has a name, a short context
  // label, and one or more bullet points (bullets: ['…', '…']).
  projects: [
    {
      name: 'Wowhead Reimagined',
      context: 'Independent, AI-assisted concept',
      bullets: [
        'Explored character- and game-version-aware discovery across guides, search and saved resources.',
        'Developed an interactive wireframe with AI assistance; independent concept, not commissioned by Wowhead.',
      ],
    },
    {
      name: 'Gamer',
      context: 'Cross-platform gaming community',
      bullets: [
        'Designed onboarding, faction selection and group creation for a concept that helps players connect across consoles.',
        'Refined the faction explanation, confirmation prompt and NFC terminology from usability feedback.',
      ],
    },
    {
      name: 'Trellised',
      context: 'Client website for a garden consultancy',
      bullets: [
        'Collaborated with the client to map service discovery and consultation booking.',
        'Designed flows that help customers understand consultation options before booking.',
      ],
    },
    {
      name: 'Harp',
      context: 'Subscription conversion concept',
      bullets: [
        'Explored freemium-to-premium flows; refined the subscription experience through two rounds of usability testing.',
      ],
    },
  ],
  // "Professional experience", most recent first.
  experience: [
    { name: 'Starbucks', title: 'Store Manager', dates: '2013–2020', description: 'Managed and trained a 10-person team; oversaw scheduling, inventory and sales goals.' },
    { name: 'Justice / Limited Too', title: 'Store Manager', dates: '2007–2013', description: 'Led a 20-person team at a store with $1M annual sales; planned floor layouts and window displays.' },
  ],
  // "Education".
  education: { name: 'Springboard', credential: 'UX/UI Design Certificate', date: '2023', description: '700+ hours of mentor-led training and four portfolio projects.' },
  // "Skills", shown in one line separated by dots.
  skills: ['Figma', 'User research', 'Usability testing', 'Information architecture', 'Wireframing', 'Interactive prototyping', 'Responsive UI', 'Design systems'],
}
