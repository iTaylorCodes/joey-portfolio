import { ImageType } from './image'

export interface ProjectType {
  title: string
  description: string
  link: string
  category: { data: { id: number; attributes: { title: string } } }
  image: {
    data: {
      id: number
      attributes: ImageType
    } | null
  }
}
