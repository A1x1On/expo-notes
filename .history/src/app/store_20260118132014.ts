import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import noteReducer from '../features/note/noteSlice'
import { noteApi } from '../services/noteService'

export const store = configureStore({
  reducer: {
    note: noteReducer,
    [noteApi.reducerPath]: noteApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(noteApi.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
