import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useGetNotesQuery, useInsertNotesMutation } from '../../services/noteService'

import type { RootState } from '../../app/store'
import {
  // reset,
  // resetDialog,
  // setFilter,
  setParams,
  setData,
  setLoading,
} from './noteSlice'

import type {
  INoteRecs, // IRouteParams
} from '../../entities/note'

export const useNote = () => {
  const dispatch = useDispatch()

  // const { data, isLoading, refetch, isError, error, isFetching, isSuccess } = useGetNotesQuery() // автоматическая загрузка
  // // Автоматически синхронизируем данные с Redux
  // useEffect(() => {
  //   if (data) {
  //     dispatch(setData(data))
  //   }
  // }, [data, dispatch]) // Сработает при каждом изменении data
  // // Можно добавить fetch если все же нужен
  // const fetch = useCallback(async () => {
  //   return await refetch().unwrap()
  // }, [refetch])

  const [
    getNotes,
    {
      data,
      isLoading, // только первая загрузка не важно сеть или кеш (полезно для скелетонов)
      isFetching, // просто всегда загрузка из сети ли кеша
      isError,
      error,
    },
  ] = useLazyGetNotesQuery()

  //   const {
  //   data,           // Данные с сервера
  //   isLoading,      // Загружаются ли данные
  //   isError,        // Была ли ошибка
  //   error,          // Объект ошибки
  //   refetch,        // Функция для повторного запроса
  //   isFetching,     // Идет ли запрос (включая refetch)
  //   isSuccess,      // Успешно ли завершился запрос
  // } = useGetNotesQuery();
  const [insertNotes] = useInsertNotesMutation()
  //   const [insertNotes, {
  //   isLoading,      // Выполняется ли мутация
  //   isError,        // Была ли ошибка
  //   error,          // Объект ошибки
  //   isSuccess,      // Успешно ли завершилась
  //   reset,          // Сбросить состояние мутации
  // }] = useInsertNotesMutation();

  const noteState = useSelector((state: RootState) => state.note)

  // const fetch = useCallback(async () => {
  //   // const { selectedAccounts } = routeState.filter

  //   // if (!selectedAccounts.length) return

  //   dispatch(setLoading(true))

  //   // dispatch(setParams())

  //   try {
  //     // const params: IRouteParams = {
  //     //   criteria: routeState.params.criteria,
  //     //   options: routeState.params.options,
  //     // }

  //     const response = await getNotes().unwrap()
  //     dispatch(setData(response))
  //   } catch (error) {
  //     // Отправка в Sentry
  //     console.error('Fetch routes error:', error)
  //     // sendToSentry(error) - добавьте вашу реализацию
  //   } finally {
  //     dispatch(setLoading(false))
  //   }
  // }, [dispatch, getNotes])

  const insert = useCallback(async () => {
    // const { selectedAccounts } = routeState.filter

    // if (!selectedAccounts.length) return

    dispatch(setLoading(true))

    // dispatch(setParams([{ title: 'fdssdf', content: 'blablabalbalbal blab alblab lab lba' }]))
    const recs = [{ title: 'НОВАЯ 2026', content: 'АБСОЛЮТНО НОВАЯ ЗАМЕТКА' }] as INoteRecs[]

    try {
      // const params: IRouteParams = {
      //   criteria: routeState.params.criteria,
      //   options: routeState.params.options,
      // }

      await insertNotes(recs).unwrap()
      // dispatch(setData(response))
    } catch (error) {
      // Отправка в Sentry
      console.error('Fetch routes error:', error)
      // sendToSentry(error) - добавьте вашу реализацию
    } finally {
      dispatch(setLoading(false))
    }
  }, [dispatch, insertNotes])

  // const handleReset = useCallback(() => {
  //   dispatch(reset())
  // }, [dispatch])

  // const handleSetFilter = useCallback((filter: Partial<IRouteFilter>) => {
  //   dispatch(setFilter(filter))
  // }, [dispatch])

  return {
    // State
    isLoading: noteState.isLoading,
    // filter: routeState.filter,
    // params: routeState.params,
    data: noteState.data,
    // headers: routeState.headers,
    // result: routeState.result,
    // singleMasks: routeState.singleMasks,
    // formSet: routeState.formSet,
    // gtAction: routeState.gtAction,

    // Actions
    fetch,
    insert,
    // reset: handleReset,
    // resetDialog: handleResetDialog,
    // setFilter: handleSetFilter,
  }
}
