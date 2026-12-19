import gamerCaseStudy from '@/lib/assets/case-studies/gamer.png'
import savrCaseStudy from '@/lib/assets/case-studies/savr.png'
import trellisedCaseStudy from '@/lib/assets/case-studies/trellised.png'
import gamer from '@/lib/assets/images/gamer.webp'
import harp from '@/lib/assets/images/harp.webp'
import savr from '@/lib/assets/images/savr.webp'
import trellised from '@/lib/assets/images/trellised.webp'
import { Projects } from '@/types/project'

export const projects: Projects = {
  trellised: {
    name: 'Trellised',
    images: [trellised],
    type: 'Client Project',
    description: `Designing a mobile website for 'Trellised Garden Support' to empower gardeners with expert advice, while enhancing client interaction through innovative design and future technological integrations.`,
    caseStudyImage: trellisedCaseStudy,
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
