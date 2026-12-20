// ─────────────────────────────────────────────────────────────────────────────
// Joey's details
//
// Joey's name, photo, bio, résumé link and contact details. These are used all
// over the site (the navbar, homepage, About page, Contact page and footer), so
// changing something here changes it everywhere.
//
// Editing tips:
//   - Text goes between backticks (`like this`) or quotes ('like this').
//     Backticks are the easiest choice, because the text can then contain
//     apostrophes (I'm, don't) and run over several lines.
//   - Keep the comma at the end of each line.
// ─────────────────────────────────────────────────────────────────────────────

import { User } from '@/types/user'
// Joey's photo on the About page. To change it, add the new photo to
// src/lib/assets/images/ (square, about 1080 × 1080 px, saved as .webp) and
// change the file name here.
import joey from '@/lib/assets/images/joey1.webp'

export const designer: User = {
  firstName: 'Joey',
  lastName: 'Taylor',
  fullName: 'Joey Taylor',
  image: joey,
  // Shown in the homepage introduction ("a UI/UX designer based in …").
  location: 'Los Angeles',
  // The bio on the About page. Each paragraph goes between <p> and </p>.
  // To add a paragraph, add another <p>…</p>.
  bio: `<p>I'm Joey Taylor, a UX/UI designer based in Los Angeles. I design digital experiences that make information easier to find, understand and act on, with a particular interest in gaming communities and complex products.</p>
  <p>Before design, I led retail teams at Starbucks and Justice. Years of working directly with people taught me to listen carefully, spot friction and turn everyday problems into practical improvements. I completed Springboard's UX/UI Design certificate in 2023, with over 700 hours of mentor-led training and four portfolio projects.</p>
  <p>My design process combines user research, information architecture, wireframing, interactive Figma prototypes and usability testing. I enjoy translating feedback into specific changes in an interface rather than treating research as a separate activity.</p>
  <p>As a longtime World of Warcraft player, I know how much thoughtful interaction design matters when people are navigating dense information. My independent Wowhead concept explores that challenge through character-aware discovery, and was developed with AI assistance.</p>`,
  // The web résumé and downloadable PDF are both hosted with this portfolio.
  resumeLink: '/resume',
  // Ways to contact Joey, shown on the Contact page and in the homepage footer.
  // To add another one, see the instructions at the top of
  // src/app/components/Footer/Footer.tsx.
  contact: {
    Email: `Joeyuiux@gmail.com`,
    LinkedIn: `https://www.linkedin.com/in/joey-taylor-uiuxdesigner/`,
  },
}

