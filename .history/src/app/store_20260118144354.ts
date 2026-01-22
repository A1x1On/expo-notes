import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import noteReducer from '../features/note/noteSlice'
import { noteService } from '../services/noteService'

export const store = configureStore({
  reducer: {
    note: noteReducer,
    [noteService.reducerPath]: noteService.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(noteService.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
