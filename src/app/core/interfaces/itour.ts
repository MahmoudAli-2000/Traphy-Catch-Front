export interface ITour {
  id: number
  imageCover: string
  isActive: boolean
  duration: number
  price: number
  priceDollar?: number
  priceEuro?: number
  startLocation: string
  endLocation: string
  languageOptions: string
  createdAt: string
  fK_CategoryID: number
  fK_UserID: string
  fK_DestinationID: number
  categoryName: string
  destinationName: string
  titles: string
  descriptions: string
  linkVideo: any
  referneceName: string
  slug: string
  metaKeyWords:string
  metaDescription:string
}

export interface IDetailedTour {
  id: number
  imageCover: string
  isActive: boolean
  duration: number
  price: number
  priceDollar?: number
  priceEuro?: number
  startLocation: string
  endLocation: string
  languageOptions: string
  createdAt: string
  fK_CategoryID: number
  fK_UserID: string
  fK_DestinationID: number
  categoryName: string
  destinationName: string
  titles: string
  descriptions: string
  metaKeyWords:string
  metaDescription:string
  linkVideo: any
  referneceName: string
  slug: string
  durationType?: string
  translations?: TourTranslation[]
  tourImgs: TourImg[]
  highlights: Highlight[]
  includedItems: IncludedItem[]
  notIncludedItems: NotIncludedItem[]
}

export interface TourTranslation {
  language: string
  title: string
  description: string
  durationType?: string
  metaDescription: string
  metaKeyWords: string
}

export interface TourImg {
  id: number
  imageCarouselUrl: string
  isActive: boolean
  fK_TourId: any
  tourName: string
  titles: string
}

export interface Highlight {
  id: number
  language: string
  text: string
}

export interface IncludedItem {
  id: number
  language: string
  text: string
}

export interface NotIncludedItem {
  id: number
  language: string
  text: string
}