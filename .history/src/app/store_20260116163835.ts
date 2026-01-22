import { configureStore } from '@reduxjs/toolkit'
import counter from '../features/counter/counterSlice'
import users from '../features/user/userSlice'
import notes from '../features/note/noteSlice'

export const store = configureStore({
  reducer: {
    counter,
    users,
    notes,
  },
})

// Типы для TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
