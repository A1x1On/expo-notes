import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { INote } from '../entities/note'

const BACKEND_END_POINT = process.env.REACT_NATIVE_BACKEND_ENDPOINT || 'http://localhost:3000'

export const routeApi = createApi({
  reducerPath: 'routeApi',
  baseQuery: fetchBaseQuery({
    baseUrl: BACKEND_END_POINT,
    prepareHeaders: (headers) => {
      // Добавьте токены или другие заголовки если нужно
      return headers
    },
  }),
  endpoints: (builder) => ({
    getRoutes: builder.mutation<IRouteData, IRouteParams>({
      query: (params) => ({
        url: '/api/v1/routes/getRoutes',
        method: 'POST',
        body: params,
      }),
    }),
  }),
})

export const { useGetRoutesMutation } = routeApi
