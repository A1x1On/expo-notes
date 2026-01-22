// src/features/notes/noteSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction, createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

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

export interface NotesState {
  notes: Note[]
  filteredNotes: Note[]
  selectedNote: Note | null
  isLoading: boolean
  error: string | null
  searchQuery: string
  filterCategory: string
  filterTag: string
  sortBy: 'createdAt' | 'updatedAt' | 'title'
  sortOrder: 'asc' | 'desc'
}

// Начальное состояние
const initialState: NotesState = {
  notes: [],
  filteredNotes: [],
  selectedNote: null,
  isLoading: false,
  error: null,
  searchQuery: '',
  filterCategory: 'all',
  filterTag: 'all',
  sortBy: 'updatedAt',
  sortOrder: 'desc',
}

// Async thunks для работы с API
export const fetchNotes = createAsyncThunk('notes/fetchNotes', async (_, { rejectWithValue }) => {
  try {
    // В реальном проекте здесь будет вызов API
    const response = await fetch('/api/notes')
    if (!response.ok) throw new Error('Failed to fetch notes')
    return await response.json()
  } catch (error: any) {
    return rejectWithValue(error.message)
  }
})

export const createNote = createAsyncThunk('notes/createNote', async (noteData: NoteFormData, { rejectWithValue }) => {
  try {
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(noteData),
    })
    if (!response.ok) throw new Error('Failed to create note')
    return await response.json()
  } catch (error: any) {
    return rejectWithValue(error.message)
  }
})

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async ({ id, ...noteData }: { id: string } & Partial<NoteFormData>, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData),
      })
      if (!response.ok) throw new Error('Failed to update note')
      return await response.json()
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteNote = createAsyncThunk('notes/deleteNote', async (id: string, { rejectWithValue }) => {
  try {
    const response = await fetch(`/api/notes/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) throw new Error('Failed to delete note')
    return id // Возвращаем ID удаленной заметки
  } catch (error: any) {
    return rejectWithValue(error.message)
  }
})

// Создаем slice
const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    // Синхронные действия
    selectNote: (state, action: PayloadAction<string>) => {
      state.selectedNote = state.notes.find((note) => note.id === action.payload) || null
    },

    clearSelectedNote: (state) => {
      state.selectedNote = null
    },

    pinNote: (state, action: PayloadAction<string>) => {
      const note = state.notes.find((n) => n.id === action.payload)
      if (note) {
        note.isPinned = !note.isPinned
        note.updatedAt = new Date().toISOString()
      }
      applyFilters(state)
    },

    archiveNote: (state, action: PayloadAction<string>) => {
      const note = state.notes.find((n) => n.id === action.payload)
      if (note) {
        note.isArchived = !note.isArchived
        note.updatedAt = new Date().toISOString()
      }
      applyFilters(state)
    },

    // Фильтрация и поиск
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
      applyFilters(state)
    },

    setFilterCategory: (state, action: PayloadAction<string>) => {
      state.filterCategory = action.payload
      applyFilters(state)
    },

    setFilterTag: (state, action: PayloadAction<string>) => {
      state.filterTag = action.payload
      applyFilters(state)
    },

    setSortBy: (state, action: PayloadAction<NotesState['sortBy']>) => {
      state.sortBy = action.payload
      applyFilters(state)
    },

    setSortOrder: (state, action: PayloadAction<NotesState['sortOrder']>) => {
      state.sortOrder = action.payload
      applyFilters(state)
    },

    // Вспомогательная функция для применения фильтров
    applyFilters: (state) => {
      let filtered = [...state.notes]

      // Поиск по заголовку и содержимому
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filtered = filtered.filter(
          (note) => note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)
        )
      }

      // Фильтрация по категории
      if (state.filterCategory !== 'all') {
        filtered = filtered.filter((note) => note.category === state.filterCategory)
      }

      // Фильтрация по тегу
      if (state.filterTag !== 'all') {
        filtered = filtered.filter((note) => note.tags.includes(state.filterTag))
      }

      // Сортировка
      filtered.sort((a, b) => {
        let comparison = 0

        if (state.sortBy === 'createdAt') {
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        } else if (state.sortBy === 'updatedAt') {
          comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
        } else if (state.sortBy === 'title') {
          comparison = a.title.localeCompare(b.title)
        }

        return state.sortOrder === 'asc' ? comparison : -comparison
      })

      // Приоритет для закрепленных заметок
      if (state.sortBy === 'updatedAt') {
        filtered.sort((a, b) => {
          if (a.isPinned && !b.isPinned) return -1
          if (!a.isPinned && b.isPinned) return 1
          return 0
        })
      }

      state.filteredNotes = filtered
    },

    // Очистка ошибок
    clearError: (state) => {
      state.error = null
    },
  },

  extraReducers: (builder) => {
    builder
      // fetchNotes
      .addCase(fetchNotes.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes = action.payload
        applyFilters(state)
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // createNote
      .addCase(createNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes.unshift(action.payload) // Добавляем в начало
        applyFilters(state)
      })
      .addCase(createNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // updateNote
      .addCase(updateNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.isLoading = false
        const index = state.notes.findIndex((n) => n.id === action.payload.id)
        if (index !== -1) {
          state.notes[index] = action.payload
          if (state.selectedNote?.id === action.payload.id) {
            state.selectedNote = action.payload
          }
        }
        applyFilters(state)
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })

      // deleteNote
      .addCase(deleteNote.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.isLoading = false
        state.notes = state.notes.filter((note) => note.id !== action.payload)
        if (state.selectedNote?.id === action.payload) {
          state.selectedNote = null
        }
        applyFilters(state)
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
  },
})

// Вспомогательная функция для применения фильтров
function applyFilters(state: NotesState) {
  const { notes, searchQuery, filterCategory, filterTag, sortBy, sortOrder } = state
  let filtered = [...notes]

  // Поиск
  if (searchQuery) {
    const query = searchQuery.toLowerCase()
    filtered = filtered.filter(
      (note) => note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)
    )
  }

  // Фильтрация по категории
  if (filterCategory !== 'all') {
    filtered = filtered.filter((note) => note.category === filterCategory)
  }

  // Фильтрация по тегу
  if (filterTag !== 'all') {
    filtered = filtered.filter((note) => note.tags.includes(filterTag))
  }

  // Сортировка
  filtered.sort((a, b) => {
    let comparison = 0

    if (sortBy === 'createdAt') {
      comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    } else if (sortBy === 'updatedAt') {
      comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
    } else if (sortBy === 'title') {
      comparison = a.title.localeCompare(b.title)
    }

    return sortOrder === 'asc' ? comparison : -comparison
  })

  // Приоритет для закрепленных заметок
  if (sortBy === 'updatedAt') {
    filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return 0
    })
  }

  state.filteredNotes = filtered
}

// Экспортируем actions
export const {
  selectNote,
  clearSelectedNote,
  pinNote,
  archiveNote,
  setSearchQuery,
  setFilterCategory,
  setFilterTag,
  setSortBy,
  setSortOrder,
  applyFilters: applyFiltersAction,
  clearError,
} = notesSlice.actions

// Селекторы
export const selectNotesState = (state: RootState) => state.notes

export const selectAllNotes = createSelector([selectNotesState], (notes) => notes.notes)

export const selectFilteredNotes = createSelector([selectNotesState], (notes) => notes.filteredNotes)

export const selectSelectedNote = createSelector([selectNotesState], (notes) => notes.selectedNote)

export const selectIsLoading = createSelector([selectNotesState], (notes) => notes.isLoading)

export const selectError = createSelector([selectNotesState], (notes) => notes.error)

export const selectSearchQuery = createSelector([selectNotesState], (notes) => notes.searchQuery)

export const selectFilterCategory = createSelector([selectNotesState], (notes) => notes.filterCategory)

export const selectFilterTag = createSelector([selectNotesState], (notes) => notes.filterTag)

export const selectSortBy = createSelector([selectNotesState], (notes) => notes.sortBy)

export const selectSortOrder = createSelector([selectNotesState], (notes) => notes.sortOrder)

// Производные селекторы
export const selectActiveNotes = createSelector([selectAllNotes], (notes) =>
  notes.filter((note: Note) => !note.isArchived)
)

export const selectArchivedNotes = createSelector([selectAllNotes], (notes) =>
  notes.filter((note: Note) => note.isArchived)
)

export const selectPinnedNotes = createSelector([selectAllNotes], (notes) =>
  notes.filter((note: Note) => note.isPinned && !note.isArchived)
)

export const selectCategories = createSelector([selectAllNotes], (notes) => {
  const categories = notes.map((note: Note) => note.category)
  return ['all', ...Array.from(new Set(categories))]
})

export const selectTags = createSelector([selectAllNotes], (notes) => {
  const allTags = notes.flatMap((note: Note) => note.tags)
  return ['all', ...Array.from(new Set(allTags))]
})

export const selectNoteById = (id: string) =>
  createSelector([selectAllNotes], (notes) => notes.find((note: Note) => note.id === id))

export const selectNotesStats = createSelector(
  [selectAllNotes, selectActiveNotes, selectArchivedNotes, selectPinnedNotes],
  (all, active, archived, pinned) => ({
    total: all.length,
    active: active.length,
    archived: archived.length,
    pinned: pinned.length,
  })
)

export default notesSlice.reducer
