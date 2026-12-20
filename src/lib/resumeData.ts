// Public, ATS-friendly résumé content. Based on Joey's latest résumé;
// contact details are limited to the already-public website email and location.
export const resume = {
  summary: 'UX/UI designer and longtime World of Warcraft player focused on making complex information easier to find and use. Experienced in responsive web and mobile flows, interactive Figma prototypes, and translating user feedback into specific interface changes. Former customer-experience team leader.',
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
  experience: [
    { name: 'Starbucks', title: 'Store Manager', dates: '2013–2020', description: 'Managed and trained a 10-person team; oversaw scheduling, inventory and sales goals.' },
    { name: 'Justice / Limited Too', title: 'Store Manager', dates: '2007–2013', description: 'Led a 20-person team at a store with $1M annual sales; planned floor layouts and window displays.' },
  ],
  education: { name: 'Springboard', credential: 'UX/UI Design Certificate', date: '2023', description: '700+ hours of mentor-led training and four portfolio projects.' },
  skills: ['Figma', 'User research', 'Usability testing', 'Information architecture', 'Wireframing', 'Interactive prototyping', 'Responsive UI', 'Design systems'],
}
