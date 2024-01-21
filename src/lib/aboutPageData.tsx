import { designer } from './designerData'

export interface AboutPageData {
  title: string
  greeting: string
}

export const aboutPageData: AboutPageData = {
  title: `Hello! I'm ${designer.firstName}.`,
  greeting: `Thanks for checking me out!`,
}
