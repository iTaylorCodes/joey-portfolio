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
  bio: `<p>I'm a creative and empathetic UI/UX designer from Los Angeles. With a colorful career spanning over 16 years, I've juggled the joyful chaos of being a children's photographer, customer relations. Along the way, I've also had the intriguing opportunity to work as a psychic medium, offering guidance and insights to over 1000 clients and even some of your favorite celebrities like Brad Pitt!</p>
  <p>While my days in customer service are behind me, the valuable lessons I learned there have stayed with me. These experiences weren't just about keeping things running smoothly; they were my first steps in understanding what people love and need. Today, these insights fuel my designs, helping me create interfaces that are not just pretty but really click with users.</p>
  <p>I believe design is like a good conversation - it's all about connecting and understanding each other. That's why empathy is at the heart of everything I design. Whether it's a sleek website or a fun app, my goal is to make sure it resonates with users on an emotional level.</p>
  <p>When I'm not busy designing, you can find me exploring my other passions. Whether I'm playing video games with my husband, experimenting with new recipes, getting creative with paints, or capturing life's moments through my camera, each hobby adds a splash of inspiration to my work. And let's not forget my love for animal rights, music, and a bit of soulful spirituality - these aren't just interests, they're part of who I am.</p>
  <p>I'm more than just a designer - I'm a storyteller, a problem-solver, and someone who bridges the gap between imagination and reality. I'm Joey Taylor, and I'm here to add a little more color and a lot more understanding to the world of UI/UX design. Let's chat and see how we can make your next project not just successful, but spectacular!"</p>`,
  // The "View Resume" button on the About page opens this link. The résumé is a
  // Google Doc shared as "Anyone with the link can view", so anyone who
  // clicks the button can read it.
  resumeLink:
    'https://docs.google.com/document/d/1_8yylgAL08ZFCTRlQsjMFnrAFjq4ObhVTcPTaD80zDw/edit',
  // Ways to contact Joey, shown on the Contact page and in the homepage footer.
  // To add another one, see the instructions at the top of
  // src/app/components/Footer/Footer.tsx.
  contact: {
    Email: `Joeyuiux@gmail.com`,
    LinkedIn: `https://www.linkedin.com/in/joey-taylor-uiuxdesigner/`,
  },
}
