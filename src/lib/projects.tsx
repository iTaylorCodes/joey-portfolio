// ─────────────────────────────────────────────────────────────────────────────
// Projects
//
// Every project in the portfolio. Each one gets:
//   - a card in "Selected work" on the homepage, in the order listed here
//   - its own written case-study page at /project/<key>
//
// Each project starts with a short key in quotes, for example
// 'wowhead-reimagined':. The key is the end of the project's web address, so use
// lowercase letters and dashes only, with no spaces, and give every project a
// different key.
//
// What each project can have (a full checklist is in src/types/project.tsx):
//   name             The project's name, shown on its card and as the page title.
//   images           The card's thumbnail, imported at the top of this file, in
//                    brackets: [gamer]. It's also the large picture at the top of
//                    the case-study page.
//   type             A short label above the name, for example 'Design sprint'.
//   description      One or two sentences, on the card and under the page title.
//   role, focus,     The three facts shown in a row near the top of the case-study
//   outcome          page: what Joey did, what the work concentrated on, and what
//                    came out of it.
//   sections         The written case study, in order. See "Sections" below.
//   featured         true makes this the large card at the top of "Selected work"
//                    (only one project should have it). Everything else gets a
//                    regular card.
//   prototypeLink    (optional) A link to a clickable prototype (Figma, or a page
//                    in public/). Adds a button on the case-study page, and on
//                    the card too for the featured project.
//   prototypeLabel   (optional) The words on that button. Without it, the button
//                    says "Try interactive prototype".
//   figmaLink        (optional) A link to a Figma file. Adds an
//                    "Open Figma exploration" button on the case-study page.
//   caseStudyImage   (optional) The original long case-study image, imported at
//                    the top of this file. It's kept at the bottom of the
//                    case-study page, under "View original full case study".
//   externalCaseStudyLink  (optional) A case study that lives somewhere else, like
//                    Harp's Google Doc. Adds an "Original case study" button.
//   liveProjectLink  (optional) A link to the finished website or app.
//   visible          true shows the project. false hides its card and its page
//                    without deleting anything.
//
// Sections: each section is one block of the case study, with
//   heading          The section title.
//   paragraphs       One or more paragraphs, each in its own quotes:
//                    ['First paragraph.', 'Second paragraph.']
//   points           (optional) A bulleted list, written the same way.
//   image            (optional) A picture beside the text, imported at the top.
//   imageAlt         (optional, but add it with every image) A description of the
//                    picture for people using screen readers.
//   caption          (optional) A short line shown under the picture.
//
// To add a project:
//   1. Put its thumbnail in src/lib/assets/images/ (about 2000 px wide, .webp).
//      Put any section pictures there too.
//   2. Import them at the top of this file, like the lines below.
//   3. Copy a whole project below (from its key to its closing },), paste it
//      where you want it in the list, and change the details.
//   4. If it should appear on the résumé too, add it to src/lib/resumeData.ts.
// ─────────────────────────────────────────────────────────────────────────────

// The original long case-study images, kept at the bottom of each case-study page.
import gamerCaseStudy from '@/lib/assets/case-studies/gamer.jpg'
import savrCaseStudy from '@/lib/assets/case-studies/savr.jpg'
import trellisedCaseStudy from '@/lib/assets/case-studies/trellised.jpg'
// Card thumbnails and section pictures.
import gamer from '@/lib/assets/images/gamer.webp'
import harp from '@/lib/assets/images/harp.webp'
import savr from '@/lib/assets/images/savr.webp'
import trellised from '@/lib/assets/images/trellised.webp'
import wowhead from '@/lib/assets/images/wowhead-dashboard.webp'
import wowheadSearch from '@/lib/assets/images/wowhead-search.webp'
import wowheadGuide from '@/lib/assets/images/wowhead-saved.webp'
import wowheadProfile from '@/lib/assets/images/wowhead-profile.webp'
import wowheadMobile from '@/lib/assets/images/wowhead-mobile.webp'
// The checklist of what a project can contain (see src/types/project.tsx).
import { Projects } from '@/types/project'

export const projects: Projects = {
  // The featured project: the big card at the top of "Selected work". Its
  // prototype is the page in public/wowhead-prototype/, hosted with this site.
  'wowhead-reimagined': {
    name: 'Wowhead Reimagined',
    images: [wowhead],
    type: 'Independent UX exploration · Interactive wireframe',
    description: 'A character-aware discovery concept for World of Warcraft players exploring builds, rotations and gear.',
    role: 'Player perspective, problem framing & concept direction; AI-assisted wireframing and prototyping',
    focus: 'Information architecture, search, personalization, responsive interaction',
    outcome: 'Clickable mid-fidelity wireframe; usability validation planned',
    featured: true,
    prototypeLink: '/wowhead-prototype/index.html',
    prototypeLabel: 'Try the interactive wireframe',
    visible: true,
    sections: [
      {
        heading: 'The challenge',
        paragraphs: [
          'As a longtime World of Warcraft player, I visit Wowhead to look up class builds, gear and rotations. My own experience is that locating the exact information for a particular character or game version can take more effort than I would like.',
          'How might we make the most relevant resources easier to discover without reducing the breadth of information that experienced players rely on?',
          'This is a rapid, independent concept based on my personal player experience, not a commissioned redesign or a study of Wowhead’s internal data.',
        ],
      },
      {
        heading: 'From player needs to a testable concept',
        paragraphs: [
          'I started with four self-reflection questions: why I visit Wowhead, what frustrates me, what would encourage me to return and what visual direction feels appropriate. The answers helped frame a hypothesis, not validated findings from a representative sample.',
          'I chose to focus on information architecture and task flow first. Mid-fidelity wireframes make the navigation, hierarchy and interaction decisions visible without implying the visual identity is final.',
        ],
        points: [
          'Need: find builds, gear and rotation information → organize a few common class tasks together.',
          'Pain point: locating the exact result → make game version and content type explicit in search.',
          'Opportunity: a more personal starting point → keep player context and saved resources accessible.',
          'Constraint: different players need different information → keep personalization optional and preserve unrestricted browsing.',
        ],
      },
      {
        heading: '01 · A character-aware starting point',
        paragraphs: [
          'The desktop homepage wireframe above places the active character beside class-resource shortcuts. Players can open a class guide directly, search the knowledge base, or change context. The recently viewed list updates as resources are opened.',
          'This is a possible entry point for returning players, while guest browsing remains available. The illustration placeholder reserves space for a later visual design exploration.',
        ],
      },
      {
        heading: '02 · Search with transparent filters',
        paragraphs: ['Players can narrow results by game version and content type. Character context can prioritize relevant results without hiding other matches; the visible reset and result count help users understand and reverse their choices.'],
        image: wowheadSearch,
        imageAlt: 'Grayscale wireframe of search results for Arcane Mage, with version, content-type and character-context filters.',
        caption: 'Search wireframe: the user controls scope and relevance.',
      },
      {
        heading: '03 · Find and save the right guide',
        paragraphs: ['A familiar section menu provides paths to talent builds, rotation, gear and related resources. Version metadata and player context stay visible. A save action changes state immediately and adds the resource to the character workspace.'],
        image: wowheadGuide,
        imageAlt: 'Grayscale guide wireframe with section navigation, save resource button and player context sidebar.',
        caption: 'Guide wireframe: clear hierarchy and an explicit save action.',
      },
      {
        heading: '04 · Switch character without losing orientation',
        paragraphs: ['My Wowhead demonstrates switching between simulated Retail and WoW: Forever profiles. The active profile shapes recommendations, while saved resources remain available and labeled by version. Manual profiles and guest mode demonstrate the interaction without requiring a real account integration.'],
        image: wowheadProfile,
        imageAlt: 'Grayscale character management wireframe with Zelfa Monk, Ironwake and saved resources.',
        caption: 'Character workspace: change context, manage saved resources or browse without personalization.',
      },
      {
        heading: '05 · Responsive interaction',
        paragraphs: ['On mobile, player context becomes a compact control, the class-resource cards stack vertically and navigation moves to the bottom. Grayscale wireframes intentionally reserve color, imagery and typography decisions for a later iteration.'],
        image: wowheadMobile,
        imageAlt: 'Mobile grayscale homepage wireframe with compact character context, search and bottom navigation.',
        caption: 'Mobile wireframe: key actions remain accessible at a smaller screen size.',
      },
      {
        heading: 'What I would validate next',
        paragraphs: ['The prototype demonstrates an interaction hypothesis with sample data, not a measured improvement. The key flows were programmatically checked at desktop, tablet and mobile widths; that is a functional check rather than user research. I would recruit representative players and compare task performance with the current experience.'],
        points: [
          'Find the correct class guide: measure task success, time and wrong-version selections.',
          'Search, filter and save: observe discoverability, errors and confidence.',
          'Switch character or browse as a guest: check users understand when personalization applies.',
          'Review data availability, accessibility, performance, editorial and advertising constraints with product and engineering.',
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
