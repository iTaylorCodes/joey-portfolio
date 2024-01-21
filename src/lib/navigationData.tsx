type LinkName = string
type LinkDestination = string

export interface NavData {
  [key: LinkName]: LinkDestination
}

export const navigationData: NavData = {
  'My Projects': '/',
  'About Me': '/about',
  'Contact Me': '/contact',
}

export const navigationDataSimplified: NavData = {
  Projects: '/',
  About: '/about',
  Contact: '/contact',
}
