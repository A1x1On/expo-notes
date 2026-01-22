import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { INote } from '../entities/note'

const BACKEND_END_POINT = process.env.REACT_NATIVE_BACKEND_ENDPOINT || 'http://localhost:4005/notes'

export const noteApi = createApi({
  reducerPath: 'noteApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BACKEND_END_POINT,
    prepareHeaders: (headers) => {
      // Добавьте токены или другие заголовки если нужно
      return headers
    },
  }),
  endpoints: (builder) => ({
    getNotes: builder.mutation<INote[], void>({
      query: () => ({
        url: '',
        method: 'GET',
        providesTags: ['Note'], // Именует кеш
      }),
    }),

    // createNote: builder.mutation<INote, Partial<INote>>({
    //   query: (newNote) => ({
    //     url: '/notes',
    //     method: 'POST',
    //     body: newNote,
    //   }),
    //   invalidatesTags: ['Note'], // ← запрос помечает что кеш не валидный и делается автоматически get запрос!
    // }),
  }),
})

export const { useGetNotesMutation } = noteApi
