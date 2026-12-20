// Project content, in homepage display order. Each project has a readable case
// study; original image-based studies and external documents remain available.
import gamerCaseStudy from '@/lib/assets/case-studies/gamer.jpg'
import savrCaseStudy from '@/lib/assets/case-studies/savr.jpg'
import trellisedCaseStudy from '@/lib/assets/case-studies/trellised.jpg'
import gamer from '@/lib/assets/images/gamer.webp'
import harp from '@/lib/assets/images/harp.webp'
import savr from '@/lib/assets/images/savr.webp'
import trellised from '@/lib/assets/images/trellised.webp'
import wowhead from '@/lib/assets/images/wowhead-dashboard.webp'
import wowheadSearch from '@/lib/assets/images/wowhead-search.webp'
import wowheadSaved from '@/lib/assets/images/wowhead-saved.webp'
import wowheadProfile from '@/lib/assets/images/wowhead-profile.webp'
import wowheadMobile from '@/lib/assets/images/wowhead-mobile.webp'
import { Projects } from '@/types/project'

export const projects: Projects = {
  'wowhead-reimagined': {
    name: 'Wowhead Reimagined',
    images: [wowhead],
    type: 'Independent UX/UI concept · AI-assisted',
    description: 'Helping World of Warcraft players find the right build, guide and gear information faster through character-aware discovery.',
    role: 'Concept direction, player perspective & design review; AI-assisted design and prototyping',
    focus: 'Information architecture, search, personalization, responsive UI',
    outcome: 'Interactive web prototype and editable Figma exploration; validation planned',
    featured: true,
    prototypeLink: '/wowhead-prototype/index.html',
    figmaLink: 'https://www.figma.com/design/WLvQHUv6qKlcICceZxvdGd',
    visible: true,
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'As a longtime World of Warcraft player, I often visit Wowhead to research class builds, gear and rotations. My own experience is that it can take too much effort to locate the exact information I need for a specific character or game version.',
          'The design question: how might a reference site make a complex knowledge base feel more relevant without taking away the power and depth that experienced players rely on?',
          'This is an independent, speculative redesign motivated by personal player experience. It was not commissioned by Wowhead and is not based on internal analytics, broad user research or live gameplay data.',
        ],
      },
      {
        heading: 'From player needs to design priorities',
        paragraphs: ['My starting assumptions came from reflecting on four questions about why I use the site, what frustrates me, what would bring me back, and how the experience should look. These are one player’s observations, not validated research findings.'],
        points: [
          'Make class builds, gear and rotations easier to reach.',
          'Keep the active character and game version visible so users know which context is being applied.',
          'Offer a personal dashboard and saved resources without requiring personalization to browse.',
          'Combine the atmosphere of fantasy gaming with restrained, modern interface patterns.',
        ],
      },
      {
        heading: '01 · A dashboard that reflects the player',
        paragraphs: ['A character-context panel and class-resource shortcuts give returning players a starting point. The dashboard links to the existing kinds of resources players expect rather than inventing a new database. Guest browsing remains available in the web prototype.'],
        image: wowhead,
        imageAlt: 'Desktop concept dashboard showing Zelfa Monk, Retail context, class resources and recently viewed items.',
        caption: 'Character-aware home: common tasks are organized around the active character.',
      },
      {
        heading: '02 · Search with transparent filters',
        paragraphs: ['Search results keep game version and content type explicit. Character relevance can prioritize useful results without silently hiding other matches. A visible reset and clear result counts help users understand and reverse their choices.'],
        image: wowheadSearch,
        imageAlt: 'Search results for arcane mage, showing a recommended result and version and content filters.',
        caption: 'Search: clear metadata and context-aware ranking.',
      },
      {
        heading: '03 · Guides worth returning to',
        paragraphs: ['The guide experience keeps the content hierarchy simple: a clear title, familiar guide sections, relevant version metadata, character context and a save action. The saved state gives immediate feedback and provides a path back to the guide later.'],
        image: wowheadSaved,
        imageAlt: 'Arcane Mage guide displaying the saved state and related guide sections.',
        caption: 'Guide detail with an explicit confirmation after saving.',
      },
      {
        heading: '04 · Change context without losing orientation',
        paragraphs: ['My Wowhead makes it possible to switch between simulated Retail and WoW: Forever character profiles. The active profile changes recommendations; saved resources remain visible, labeled by version. This is a prototype of the interaction, not a working account integration.'],
        image: wowheadProfile,
        imageAlt: 'My Wowhead with Zelfa Monk and Ironwake character profiles and saved resources.',
        caption: 'Character management and saved resource collection.',
      },
      {
        heading: '05 · Responsive visual system',
        paragraphs: ['The dark slate surfaces, muted gold accent and original fantasy illustration establish a distinct visual direction. Consistent typography, reusable controls, clear focus states and content-first layouts keep the design practical. On mobile, navigation and shortcuts are reorganized for smaller screens.'],
        image: wowheadMobile,
        imageAlt: 'Mobile dashboard concept with compact header, character context and class guide shortcuts.',
        caption: 'Mobile concept: the same priority tasks in a compact layout.',
      },
      {
        heading: 'What I would validate next',
        paragraphs: ['The prototype demonstrates a hypothesis, not a measured improvement. I would recruit players across different game versions, classes and experience levels, then compare a small set of representative tasks with the current experience.'],
        points: [
          'Find the correct guide for an active character: measure time, success and wrong-version selections.',
          'Search, filter and save a resource: observe discoverability, errors and confidence.',
          'Switch character or browse as a guest: test whether context and personalization stay understandable.',
          'Review practical constraints with engineering: data availability, accessibility, content ownership, performance and editorial/advertising needs.',
        ],
      },
    ],
  },
  gamer: {
    name: 'Gamer',
    images: [gamer],
    type: 'Gaming community · Mobile app concept',
    description: 'Making it easier for players across platforms to find compatible communities and connect through shared interests.',
    role: 'UX/UI design · Springboard capstone',
    focus: 'Onboarding, community discovery, prototyping and testing',
    outcome: 'Iterated onboarding and terminology from usability feedback',
    caseStudyImage: gamerCaseStudy,
    prototypeLink: 'https://www.figma.com/proto/ePTDgOD9MYQcX2cfEhI8Ko/Gamer-Redesign-Prototype?type=design&node-id=24-778&t=AihuzF4IysA5nCSf-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=7%3A322&mode=design',
    visible: true,
    sections: [
      { heading: 'The challenge', paragraphs: ['Players can have difficulty finding a group that shares their play style, especially when they use different consoles or platforms. Gamer explores how a social gaming app could make those connections easier.'] },
      { heading: 'Research and design', paragraphs: ['I used user interviews, personas, jobs-to-be-done and user journeys to frame the design. The concept brings together onboarding, faction selection, groups and player profiles; NFC accessories explore an additional in-person way to connect.'] },
      { heading: 'Iterating from feedback', paragraphs: ['Usability feedback led to tangible interface changes, including a faction explainer, a less intimidating confirmation prompt and renaming “NFC” to “Shop NFC” to clarify what users would find.'], points: ['What does choosing a faction mean?', 'What feedback reassures a player their selection is correct?', 'Does a label clearly communicate the next action?'] },
      { heading: 'Reflection', paragraphs: ['This project taught me to make unfamiliar gaming concepts discoverable and to turn test observations into concrete interface changes. The design remains a concept rather than a launched social network.'] },
    ],
  },
  trellised: {
    name: 'Trellised',
    images: [trellised],
    type: 'Client project · Responsive service website',
    description: 'Clarifying garden-consultancy services and the booking journey so prospective clients can understand their options before committing.',
    role: 'UX/UI design · Client collaboration',
    focus: 'Discovery research, service information architecture, booking flows',
    outcome: 'Designed consultation and service-discovery experience',
    caseStudyImage: trellisedCaseStudy,
    prototypeLink: 'https://www.figma.com/proto/OW7kNX4dli2lXKL5k5lhOs/4.0-Trellised?type=design&node-id=170-2629&t=27VTAxhgsXCsTeZV-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=170%3A2629&mode=design',
    visible: true,
    sections: [
      { heading: 'The challenge', paragraphs: ['Potential clients need to understand what garden support includes, what to expect from a consultation, and which service fits their situation. The experience needed to communicate expertise without overwhelming new gardeners.'] },
      { heading: 'Turning research into structure', paragraphs: ['I collaborated with the client to map the discovery-to-consultation journey, using interview findings to prioritize clear service descriptions, process steps and booking information. The design considers gift consultations and ongoing care as distinct needs.'] },
      { heading: 'The interface', paragraphs: ['The responsive concept combines an approachable visual direction with clear paths to consultation, coaching, installation and care. Accessible information about the service and process helps customers make an informed decision.'] },
      { heading: 'Reflection', paragraphs: ['The project strengthened my ability to balance customer questions, a client’s business goals and a consistent visual identity. The original research and visual presentation are available below.'] },
    ],
  },
  harp: {
    name: 'Harp',
    images: [harp],
    type: 'Music app · Subscription experience',
    description: 'Exploring how a freemium music experience can communicate the value of a paid subscription without interfering with listening.',
    role: 'UX/UI design · Springboard capstone',
    focus: 'Conversion flows, onboarding, value communication, usability testing',
    outcome: 'Iterated subscription experience through two testing rounds',
    externalCaseStudyLink: 'https://docs.google.com/document/d/1J_GwmdXS1nvKpMPZC2uONrII-yYt4CM2wo-5rZxBR2o/edit?usp=sharing',
    visible: true,
    sections: [
      { heading: 'The challenge', paragraphs: ['A music service wants free users to understand the value of upgrading. The experience needs to introduce subscription options at relevant moments rather than forcing decisions before users can discover what the app offers.'] },
      { heading: 'Design exploration', paragraphs: ['I explored signup, sign-in and in-product subscription paths. Ideas included personalized listening recommendations and clearer family-plan benefits.'] },
      { heading: 'Testing and iteration', paragraphs: ['Two rounds of usability testing helped refine how benefits and plan options were communicated. I focused on clear labels and comparisons to help users understand the differences between plans.'] },
      { heading: 'Reflection', paragraphs: ['This project was an opportunity to connect product goals to the user experience. The result is a tested design concept, not evidence of a live commercial conversion increase.'] },
    ],
  },
  savr: {
    name: 'Savr',
    images: [savr],
    type: 'Design sprint · Mobile recipe experience',
    description: 'Exploring a simpler recipe-following experience for people preparing meals at home.',
    role: 'UX/UI design · Design sprint',
    focus: 'Task flow, information hierarchy and rapid prototyping',
    outcome: 'Recipe experience design concept',
    caseStudyImage: savrCaseStudy,
    prototypeLink: 'https://www.figma.com/proto/b7cVxpjYLpH4VeWOEEjJgW/Savr-Redesign?type=design&node-id=104-535&t=zQRRRNMzCeEMqZOh-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=104%3A535&mode=design',
    visible: true,
    sections: [
      { heading: 'The challenge', paragraphs: ['Savr is a recipe experience designed to make cooking unfamiliar meals at home easier. A recipe interface has to be useful while the cook is actively moving through steps, not just when planning a meal.'] },
      { heading: 'Design approach', paragraphs: ['The design sprint examined ways to organize recipe information and support a clearer cooking flow. I focused on presenting necessary information at the point it is needed.'] },
      { heading: 'The prototype', paragraphs: ['The original case study and clickable prototype show the sprint’s detailed process and final interface.'] },
    ],
  },
}
