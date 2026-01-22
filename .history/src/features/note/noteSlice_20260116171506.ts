// src/features/notes/noteSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { noteService } from '../../services/noteService'

// Типы
export interface Note {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
  createdAt: string
  updatedAt: string
  isPinned: boolean
  isArchived: boolean
}

export interface NoteFormData {
  title: string
  content: string
  category: string
  tags: string[]
}

interface NotesState {
  data: Note[]
  selectedNote: Note | null
  isLoading: boolean
  error: string | null
  searchQuery: string
}

// Начальное состояние
const initialState: NotesState = {
  data: [],
  selectedNote: null,
  isLoading: false,
  error: null,
  searchQuery: '',
}

// Async thunks с вызовами API через noteService
export const fetchNotes = createAsyncThunk('notes/fetchNotes', async (_, { rejectWithValue }) => {
  try {
    const notes = await noteService.getNotes()
    console.log('notes', notes)
    return notes
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка загрузки заметок')
  }
})

export const createNote = createAsyncThunk('notes/createNote', async (noteData: NoteFormData, { rejectWithValue }) => {
  try {
    // const newNote = await noteService.createNote(noteData)
    return noteData //newNote
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка создания заметки')
  }
})

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async ({ id, ...noteData }: { id: string } & Partial<NoteFormData>, { rejectWithValue }) => {
    try {
      const updatedNote = await noteService.updateNote(id, noteData)
      return updatedNote
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ошибка обновления заметки')
    }
  },
)

export const deleteNote = createAsyncThunk('notes/deleteNote', async (id: string, { rejectWithValue }) => {
  try {
    await noteService.deleteNote(id)
    return id
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка удаления заметки')
  }
})

export const togglePinNote = createAsyncThunk('notes/togglePin', async (id: string, { rejectWithValue }) => {
  try {
    const updatedNote = await noteService.togglePin(id)
    return updatedNote
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка закрепления заметки')
  }
})

export const toggleArchiveNote = createAsyncThunk('notes/toggleArchive', async (id: string, { rejectWithValue }) => {
  try {
    const updatedNote = await noteService.toggleArchive(id)
    return updatedNote
  } catch (error: any) {
    return rejectWithValue(error.message || 'Ошибка архивирования заметки')
  }
})

// Создаем slice
const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    // Синхронные actions
    selectNote: (state, action: PayloadAction<string>) => {
      state.selectedNote = state.data.find((note) => note.id === action.payload) || null
    },

    clearSelectedNote: (state) => {
      state.selectedNote = null
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },

    clearError: (state) => {
      state.error = null
    },
  },

  extraReducers: (builder) => {
    builder
      // Обработка fetchNotes
      .addCase(fetchNotes.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Обработка createNote
      .addCase(createNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.data.unshift(action.payload) // Добавляем в начало
      })
      .addCase(createNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Обработка updateNote
      .addCase(updateNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.isLoading = false
        const index = state.data.findIndex((n) => n.id === action.payload.id)
        if (index !== -1) {
          state.data[index] = action.payload
          if (state.selectedNote?.id === action.payload.id) {
            state.selectedNote = action.payload
          }
        }
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Обработка deleteNote
      .addCase(deleteNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = state.data.filter((note) => note.id !== action.payload)
        if (state.selectedNote?.id === action.payload) {
          state.selectedNote = null
        }
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // Обработка togglePinNote
      .addCase(togglePinNote.fulfilled, (state, action) => {
        const index = state.data.findIndex((n) => n.id === action.payload.id)
        if (index !== -1) {
          state.data[index] = action.payload
        }
      })

      // Обработка toggleArchiveNote
      .addCase(toggleArchiveNote.fulfilled, (state, action) => {
        const index = state.data.findIndex((n) => n.id === action.payload.id)
        if (index !== -1) {
          state.data[index] = action.payload
        }
      })
  },
})

// Экспортируем actions
export const { selectNote, clearSelectedNote, setSearchQuery, clearError } = notesSlice.actions

// Селекторы
export const selectNotes = (state: RootState) => state.notes.data
export const selectSelectedNote = (state: RootState) => state.notes.selectedNote
export const selectIsLoading = (state: RootState) => state.notes.isLoading
export const selectError = (state: RootState) => state.notes.error
export const selectSearchQuery = (state: RootState) => state.notes.searchQuery

// Производные селекторы
export const selectFilteredNotes = (state: RootState) => {
  const { data, searchQuery } = state.notes

  if (!searchQuery) return data

  const query = searchQuery.toLowerCase()
  return data.filter((note) => note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query))
}

export const selectActiveNotes = (state: RootState) => state.notes.data.filter((note) => !note.isArchived)

export const selectArchivedNotes = (state: RootState) => state.notes.data.filter((note) => note.isArchived)

export const selectPinnedNotes = (state: RootState) =>
  state.notes.data.filter((note) => note.isPinned && !note.isArchived)

export const selectNoteById = (id: string) => (state: RootState) => state.notes.data.find((note) => note.id === id)

export default notesSlice.reducer
