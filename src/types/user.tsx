import { StaticImageData } from 'next/image'

export interface User {
  firstName: string
  lastName: string
  fullName: string
  image?: StaticImageData
  location: string
  bio: string
  resumeLink?: string
  contact: {
    Email: string
    LinkedIn: string
    [key: string]: string
  }
}
