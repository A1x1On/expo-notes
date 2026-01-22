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

export interface INoteParams {
  title: string
  content: string
}

// CONSTANTS
export const NOTE = {
  id: 0,
  title: '',
  content: '',
  createdAt: '',
}
