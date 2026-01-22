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

export interface INoteRecs {
  title: string
  content: string
}

export interface INoteFilter {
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

export const NOTE_FILTER = {
  title: '',
  content: '',
}
