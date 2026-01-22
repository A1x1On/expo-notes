// src/api/noteService.ts
import axios, { type AxiosInstance, type AxiosResponse } from 'axios'
import type { Note, NoteFormData } from '../features/note/noteSlice'

// Создаем экземпляр axios с настройками
const apiClient: AxiosInstance = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Интерфейс ответа от API
interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

// Сервис для работы с заметками
export const noteService = {
  // Получить все заметки
  async getNotes(): Promise<Note[]> {
    try {
      const response: AxiosResponse<ApiResponse<Note[]>> = await apiClient.get('/notes')
      return response.data.data
    } catch (error) {
      console.error('Error fetching notes:', error)
      throw error
    }
  },

  // Получить заметку по ID
  async getNoteById(id: string): Promise<Note> {
    try {
      const response: AxiosResponse<ApiResponse<Note>> = await apiClient.get(`/notes/${id}`)
      return response.data.data
    } catch (error) {
      console.error(`Error fetching note ${id}:`, error)
      throw error
    }
  },

  // Создать новую заметку
  async createNote(noteData: NoteFormData): Promise<Note> {
    try {
      const response: AxiosResponse<ApiResponse<Note>> = await apiClient.post('/notes', noteData)
      return response.data.data
    } catch (error) {
      console.error('Error creating note:', error)
      throw error
    }
  },

  // Обновить заметку
  async updateNote(id: string, noteData: Partial<NoteFormData>): Promise<Note> {
    try {
      const response: AxiosResponse<ApiResponse<Note>> = await apiClient.put(`/notes/${id}`, noteData)
      return response.data.data
    } catch (error) {
      console.error(`Error updating note ${id}:`, error)
      throw error
    }
  },

  // Удалить заметку
  async deleteNote(id: string): Promise<{ success: boolean; id: string }> {
    try {
      const response: AxiosResponse<ApiResponse<{ id: string }>> = await apiClient.delete(`/notes/${id}`)
      return { success: true, id }
    } catch (error) {
      console.error(`Error deleting note ${id}:`, error)
      throw error
    }
  },

  // Закрепить/открепить заметку
  async togglePin(id: string): Promise<Note> {
    try {
      const response: AxiosResponse<ApiResponse<Note>> = await apiClient.patch(`/notes/${id}/pin`)
      return response.data.data
    } catch (error) {
      console.error(`Error toggling pin for note ${id}:`, error)
      throw error
    }
  },

  // Архивировать/разархивировать заметку
  async toggleArchive(id: string): Promise<Note> {
    try {
      const response: AxiosResponse<ApiResponse<Note>> = await apiClient.patch(`/notes/${id}/archive`)
      return response.data.data
    } catch (error) {
      console.error(`Error toggling archive for note ${id}:`, error)
      throw error
    }
  },
}

// Опционально: можно добавить интерцепторы
apiClient.interceptors.request.use(
  (config) => {
    // Добавляем токен авторизации
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Обработка ошибок
    if (error.response?.status === 401) {
      // Перенаправление на страницу логина
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
