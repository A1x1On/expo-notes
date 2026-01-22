// src/features/notes/noteHooks.ts
import { useCallback, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import {
  // Селекторы
  selectAllNotes,
  selectFilteredNotes,
  selectSelectedNote,
  selectIsLoading,
  selectError,
  selectSearchQuery,
  selectFilterCategory,
  selectFilterTag,
  selectSortBy,
  selectSortOrder,
  selectActiveNotes,
  selectArchivedNotes,
  selectPinnedNotes,
  selectCategories,
  selectTags,
  selectNotesStats,
  selectNoteById,
  // Actions
  selectNote,
  clearSelectedNote,
  pinNote,
  archiveNote,
  setSearchQuery,
  setFilterCategory,
  setFilterTag,
  setSortBy,
  setSortOrder,
  clearError,
  // Async thunks
  fetchNotes,
  createNote,
  updateNote,
  deleteNote,
} from './noteSlice'
import type { Note, NoteFormData } from './noteSlice'

/**
 * Основной хук для работы с заметками
 */
export const useNotes = () => {
  const dispatch = useAppDispatch()

  // Данные
  const notes = useAppSelector(selectAllNotes)
  const filteredNotes = useAppSelector(selectFilteredNotes)
  const selectedNote = useAppSelector(selectSelectedNote)
  const isLoading = useAppSelector(selectIsLoading)
  const error = useAppSelector(selectError)
  const stats = useAppSelector(selectNotesStats)
  const categories = useAppSelector(selectCategories)
  const tags = useAppSelector(selectTags)

  // Фильтры и сортировка
  const searchQuery = useAppSelector(selectSearchQuery)
  const filterCategory = useAppSelector(selectFilterCategory)
  const filterTag = useAppSelector(selectFilterTag)
  const sortBy = useAppSelector(selectSortBy)
  const sortOrder = useAppSelector(selectSortOrder)

  // CRUD операции
  const loadNotes = useCallback(() => {
    dispatch(fetchNotes())
  }, [dispatch])

  const addNote = useCallback(
    (noteData: NoteFormData) => {
      return dispatch(createNote(noteData)).unwrap()
    },
    [dispatch]
  )

  const editNote = useCallback(
    (id: string, noteData: Partial<NoteFormData>) => {
      return dispatch(updateNote({ id, ...noteData })).unwrap()
    },
    [dispatch]
  )

  const removeNote = useCallback(
    (id: string) => {
      return dispatch(deleteNote(id)).unwrap()
    },
    [dispatch]
  )

  // Действия с заметками
  const selectNoteById = useCallback(
    (id: string) => {
      dispatch(selectNote(id))
    },
    [dispatch]
  )

  const clearSelection = useCallback(() => {
    dispatch(clearSelectedNote())
  }, [dispatch])

  const togglePin = useCallback(
    (id: string) => {
      dispatch(pinNote(id))
    },
    [dispatch]
  )

  const toggleArchive = useCallback(
    (id: string) => {
      dispatch(archiveNote(id))
    },
    [dispatch]
  )

  // Фильтры и поиск
  const setSearch = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query))
    },
    [dispatch]
  )

  const setCategoryFilter = useCallback(
    (category: string) => {
      dispatch(setFilterCategory(category))
    },
    [dispatch]
  )

  const setTagFilter = useCallback(
    (tag: string) => {
      dispatch(setFilterTag(tag))
    },
    [dispatch]
  )

  const setSort = useCallback(
    (by: 'createdAt' | 'updatedAt' | 'title', order: 'asc' | 'desc' = 'desc') => {
      dispatch(setSortBy(by))
      dispatch(setSortOrder(order))
    },
    [dispatch]
  )

  const clearFilters = useCallback(() => {
    dispatch(setSearchQuery(''))
    dispatch(setFilterCategory('all'))
    dispatch(setFilterTag('all'))
    dispatch(setSortBy('updatedAt'))
    dispatch(setSortOrder('desc'))
  }, [dispatch])

  // Очистка ошибок
  const clearErrorState = useCallback(() => {
    dispatch(clearError())
  }, [dispatch])

  return {
    // Данные
    notes,
    filteredNotes,
    selectedNote,
    isLoading,
    error,
    stats,
    categories,
    tags,

    // Фильтры и сортировка
    filters: {
      searchQuery,
      filterCategory,
      filterTag,
      sortBy,
      sortOrder,
    },

    // CRUD операции
    loadNotes,
    addNote,
    editNote,
    removeNote,

    // Действия с заметками
    selectNote: selectNoteById,
    clearSelection,
    togglePin,
    toggleArchive,

    // Управление фильтрами
    setSearch,
    setCategoryFilter,
    setTagFilter,
    setSort,
    clearFilters,

    // Ошибки
    clearError: clearErrorState,

    // Проверки
    hasNotes: notes.length > 0,
    hasSelectedNote: !!selectedNote,
    isFiltered: searchQuery !== '' || filterCategory !== 'all' || filterTag !== 'all',
  }
}

/**
 * Хук для работы с конкретной заметкой
 */
export const useNote = (id: string) => {
  const dispatch = useAppDispatch()

  // Находим заметку по ID
  const note = useAppSelector((state) => selectNoteById(id)(state))
  const isLoading = useAppSelector(selectIsLoading)

  // Действия
  const edit = useCallback(
    (noteData: Partial<NoteFormData>) => {
      return dispatch(updateNote({ id, ...noteData })).unwrap()
    },
    [dispatch, id]
  )

  const remove = useCallback(() => {
    return dispatch(deleteNote(id)).unwrap()
  }, [dispatch, id])

  const togglePin = useCallback(() => {
    dispatch(pinNote(id))
  }, [dispatch, id])

  const toggleArchive = useCallback(() => {
    dispatch(archiveNote(id))
  }, [dispatch, id])

  const select = useCallback(() => {
    dispatch(selectNote(id))
  }, [dispatch, id])

  return {
    note,
    isLoading,
    exists: !!note,

    // Действия
    edit,
    remove,
    togglePin,
    toggleArchive,
    select,

    // Проверки
    isPinned: note?.isPinned || false,
    isArchived: note?.isArchived || false,
  }
}

/**
 * Хук для работы с формой заметки
 */
export const useNoteForm = (initialData?: Partial<NoteFormData>) => {
  const [formData, setFormData] = useState<NoteFormData>({
    title: initialData?.title || '',
    content: initialData?.content || '',
    category: initialData?.category || 'general',
    tags: initialData?.tags || [],
  })

  const { addNote, editNote, isLoading, error, clearError } = useNotes()

  const handleChange = useCallback((field: keyof NoteFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }, [])

  const handleSubmit = useCallback(
    async (noteId?: string) => {
      try {
        if (noteId) {
          await editNote(noteId, formData)
        } else {
          await addNote(formData)
        }
        setFormData({
          title: '',
          content: '',
          category: 'general',
          tags: [],
        })
        return true
      } catch (err) {
        console.error('Failed to save note:', err)
        return false
      }
    },
    [formData, addNote, editNote]
  )

  const addTag = useCallback(
    (tag: string) => {
      if (!formData.tags.includes(tag)) {
        setFormData((prev) => ({
          ...prev,
          tags: [...prev.tags, tag],
        }))
      }
    },
    [formData.tags]
  )

  const removeTag = useCallback((tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }))
  }, [])

  return {
    formData,
    setFormData,
    handleChange,
    handleSubmit,
    addTag,
    removeTag,
    isLoading,
    error,
    clearError,

    // Проверки
    isValid: formData.title.trim().length > 0 && formData.content.trim().length > 0,
  }
}

/**
 * Хук для работы с архивными заметками
 */
export const useArchivedNotes = () => {
  const dispatch = useAppDispatch()
  const archivedNotes = useAppSelector(selectArchivedNotes)
  const isLoading = useAppSelector(selectIsLoading)

  const restoreNote = useCallback(
    (id: string) => {
      dispatch(archiveNote(id)) // Переключаем архивный статус
    },
    [dispatch]
  )

  return {
    archivedNotes,
    isLoading,
    restoreNote,

    // Проверки
    hasArchived: archivedNotes.length > 0,
    archivedCount: archivedNotes.length,
  }
}

/**
 * Хук для работы с закрепленными заметками
 */
export const usePinnedNotes = () => {
  const pinnedNotes = useAppSelector(selectPinnedNotes)

  return {
    pinnedNotes,

    // Проверки
    hasPinned: pinnedNotes.length > 0,
    pinnedCount: pinnedNotes.length,
  }
}

/**
 * Хук для работы с активными заметками (не архивными)
 */
export const useActiveNotes = () => {
  const activeNotes = useAppSelector(selectActiveNotes)

  return {
    activeNotes,

    // Проверки
    hasActive: activeNotes.length > 0,
    activeCount: activeNotes.length,
  }
}

/**
 * Хук для поиска и фильтрации заметок
 */
export const useNoteSearch = () => {
  const dispatch = useAppDispatch()
  const searchQuery = useAppSelector(selectSearchQuery)
  const filterCategory = useAppSelector(selectFilterCategory)
  const filterTag = useAppSelector(selectFilterTag)
  const sortBy = useAppSelector(selectSortBy)
  const sortOrder = useAppSelector(selectSortOrder)

  const setSearch = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query))
    },
    [dispatch]
  )

  const setCategory = useCallback(
    (category: string) => {
      dispatch(setFilterCategory(category))
    },
    [dispatch]
  )

  const setTag = useCallback(
    (tag: string) => {
      dispatch(setFilterTag(tag))
    },
    [dispatch]
  )

  const setSorting = useCallback(
    (by: 'createdAt' | 'updatedAt' | 'title', order: 'asc' | 'desc') => {
      dispatch(setSortBy(by))
      dispatch(setSortOrder(order))
    },
    [dispatch]
  )

  const clearAllFilters = useCallback(() => {
    dispatch(setSearchQuery(''))
    dispatch(setFilterCategory('all'))
    dispatch(setFilterTag('all'))
  }, [dispatch])

  return {
    // Текущие значения
    searchQuery,
    filterCategory,
    filterTag,
    sortBy,
    sortOrder,

    // Методы
    setSearch,
    setCategory,
    setTag,
    setSorting,
    clearAllFilters,

    // Проверки
    isFiltered: searchQuery !== '' || filterCategory !== 'all' || filterTag !== 'all',
  }
}

/**
 * Хук для статистики заметок
 */
export const useNotesStats = () => {
  const stats = useAppSelector(selectNotesStats)

  const getStatsPercentage = useCallback(() => {
    if (stats.total === 0) return { active: 0, archived: 0, pinned: 0 }

    return {
      active: Math.round((stats.active / stats.total) * 100),
      archived: Math.round((stats.archived / stats.total) * 100),
      pinned: Math.round((stats.pinned / stats.total) * 100),
    }
  }, [stats])

  return {
    ...stats,
    getStatsPercentage,

    // Проверки
    hasNotes: stats.total > 0,
  }
}
