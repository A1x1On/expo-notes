export interface INote {
  id: number
  updatedAt?: string
  title: string
  content: string
  createdAt: string
}

export interface INoteData {
  success: boolean
  data: INote[]
  count: number
}

// CONSTANTS
export const NOTE = {
  id: 0,
  title: '',
  content: '',
  createdAt: '',
}
