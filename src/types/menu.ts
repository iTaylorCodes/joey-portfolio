export interface MenuType {
  title: string
  slug: string
  items: {
    data: MenuItemType[]
  }
}

export interface MenuItemType {
  id: number
  attributes: {
    order: number
    title: string
    url: string
    target: string | null
    children: {
      data: MenuItemType[]
    }
  }
}
