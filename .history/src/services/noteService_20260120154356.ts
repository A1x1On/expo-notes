import { Platform } from 'react-native'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { INote, INoteData, INoteRecs } from '../entities/note'

const BACKEND_END_POINT = process.env.REACT_NATIVE_BACKEND_ENDPOINT || 'http://localhost:4005/notes'

const getBaseUrl = () => {
  // Для разработки в Expo

  if (__DEV__) {
    // Android эмулятор
    if (Platform.OS === 'android') {
      // return 'http://10.0.2.2:4005/notes'
      return 'postgresql://postgres:123456789@gondola.proxy.rlwy.net:59825/NOTE'
    }
    // iOS симулятор
    if (Platform.OS === 'ios' || Platform.OS === 'web') {
      // return 'http://localhost:4005/notes'
      return 'postgresql://postgres:123456789@gondola.proxy.rlwy.net:59825/NOTE'
    }
  }

  // Продакшн URL
  return 'https://ваш-продакшн-сервер.com/api/notes'
}

export const noteService = createApi({
  reducerPath: 'noteService',
  baseQuery: fetchBaseQuery({
    baseUrl: getBaseUrl(),
    prepareHeaders: (headers) => {
      // Добавьте токены или другие заголовки если нужно
      return headers
    },
  }),
  tagTypes: ['Note'],

  endpoints: (builder) => ({
    getNotes: builder.query<INoteData, void>({
      query: () => ({
        url: '',
        method: 'GET',
      }),
      providesTags: ['Note'],
    }),

    insertNotes: builder.mutation<void, INoteRecs[]>({
      query: (body) => ({
        url: '',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Note'], // ← запрос помечает что кеш не валидный и делается автоматически get запрос!
    }),

    // updateNote: builder.mutation<INote, { id: string; data: Partial<INote> }>({
    //   query: ({ id, data }) => ({
    //     url: `/notes/${id}`,
    //     method: 'PUT',
    //     body: data,
    //   }),
    //   invalidatesTags: ['Note'],
    // }),

    // deleteNote: builder.mutation<void, string>({
    //   query: (id) => ({
    //     url: `/notes/${id}`,
    //     method: 'DELETE',
    //   }),
    //   invalidatesTags: ['Note'],
    // }),
  }),
})

export const { useLazyGetNotesQuery, useInsertNotesMutation } = noteService
