// ─────────────────────────────────────────────────────────────────────────────
// Projects
//
// Every project shown on the homepage. Each project gets a card on the
// homepage, in the order listed here. Projects with a case-study image also
// get their own page at /project/<key>.
//
// Each project starts with a short key, for example `gamer:`. The key is the
// end of the project's web address (/project/gamer). Use lowercase letters and
// dashes only, with no spaces, and give every project a different key.
//
// What each project can have:
//   name                   The project's name, shown on its card.
//   images                 The card's thumbnail image, imported at the top of
//                          this file. Put it in brackets: [gamer].
//   type                   A short label under the name, for example 'Design Sprint'.
//   description            One or two sentences about the project.
//   caseStudyImage         (optional) The long case-study image. The project
//                          then gets its own page, and "View Case Study" opens it.
//   externalCaseStudyLink  (optional) Use this instead of caseStudyImage when
//                          the case study lives somewhere else (a Google Doc,
//                          Behance, Notion and so on). "View Case Study" then
//                          opens that link in a new tab. Give every project
//                          one of these two.
//   prototypeLink          (optional) A Figma prototype link. Adds a
//                          "Try Prototype" button to the project's page.
//   liveProjectLink        (optional) A link to the finished website or app.
//                          Adds a "View Live Project" button to the card.
//   visible                true shows the project; false hides it without
//                          deleting it.
//
// To add a project:
//   1. Put its thumbnail in src/lib/assets/images/ (about 2000 px wide, .webp)
//      and its case-study image, if any, in src/lib/assets/case-studies/.
//   2. Import them at the top of this file, like the lines below.
//   3. Copy one of the projects below, paste it where you want it in the
//      list, and change the details.
// ─────────────────────────────────────────────────────────────────────────────

// The long case-study images, shown on each project's own page.
import gamerCaseStudy from '@/lib/assets/case-studies/gamer.png'
import savrCaseStudy from '@/lib/assets/case-studies/savr.png'
import trellisedCaseStudy from '@/lib/assets/case-studies/trellised.png'
// The thumbnail images, shown on the homepage cards.
import gamer from '@/lib/assets/images/gamer.webp'
import harp from '@/lib/assets/images/harp.webp'
import savr from '@/lib/assets/images/savr.webp'
import trellised from '@/lib/assets/images/trellised.webp'
// The list of what each project can contain (see src/types/project.tsx).
import { Projects } from '@/types/project'

export const projects: Projects = {
  trellised: {
    name: 'Trellised',
    images: [trellised],
    type: 'Client Project',
    description: `Designing a mobile website for 'Trellised Garden Support' to empower gardeners with expert advice, while enhancing client interaction through innovative design and future technological integrations.`,
    caseStudyImage: trellisedCaseStudy,
    // Turned off for now. To show a "View Live Project" button, remove the //
    // at the start of the next line.
    // liveProjectLink: 'https://www.trellisedgardens.com',
    prototypeLink:
      'https://www.figma.com/proto/OW7kNX4dli2lXKL5k5lhOs/4.0-Trellised?type=design&node-id=170-2629&t=27VTAxhgsXCsTeZV-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=170%3A2629&mode=design',
    visible: true,
  },
  gamer: {
    name: 'Gamer',
    images: [gamer],
    type: 'Mobile App Design and Development',
    description: `A journey of crafting an innovative app that connects gamers like never before, fostering a positive gaming environment, and making it easier for new gamers to join the community.`,
    caseStudyImage: gamerCaseStudy,
    prototypeLink:
      'https://www.figma.com/proto/ePTDgOD9MYQcX2cfEhI8Ko/Gamer-Redesign-Prototype?type=design&node-id=24-778&t=AihuzF4IysA5nCSf-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=7%3A322&mode=design',
    visible: true,
  },
  savr: {
    name: 'Savr',
    images: [savr],
    type: 'Design Sprint',
    description: `Designing for a new startup that wants to make it easier for people to follow new recipes, and cook great meals at home.`,
    caseStudyImage: savrCaseStudy,
    prototypeLink:
      'https://www.figma.com/proto/b7cVxpjYLpH4VeWOEEjJgW/Savr-Redesign?type=design&node-id=104-535&t=zQRRRNMzCeEMqZOh-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=104%3A535&mode=design',
    visible: true,
  },
  // Harp's case study is a Google Doc, so it uses externalCaseStudyLink and
  // has no page on this site.
  harp: {
    name: 'Harp',
    images: [harp],
    type: 'Premium Subscription Conversion',
    description: `Designing an experience that will convert freemium users into premium subscribers.`,
    externalCaseStudyLink:
      'https://docs.google.com/document/d/1J_GwmdXS1nvKpMPZC2uONrII-yYt4CM2wo-5rZxBR2o/edit?usp=sharing',
    visible: true,
  },
}
