import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLazyGetNotesQuery, useInsertNotesMutation } from '../../services/noteService'

import type { RootState } from '../../app/store'
import {
  setReset,
  setFilter,
  setParams,
  setData,
  // setLoading,
} from './noteSlice'

import type {
  INoteFilter,
  INoteRecs, // IRouteParams
} from '../../entities/note'

export const useNote = () => {
  const dispatch = useDispatch()
  const noteState = useSelector((state: RootState) => state.note)

  // const { data, isLoading, refetch, isFetching, isSuccess, isError, error } = useGetNotesQuery() // автоматическая загрузка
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

  const [insertNotes] = useInsertNotesMutation()
  //   const [insertNotes, {
  //   isLoading,      // Выполняется ли мутация
  //   isError,        // Была ли ошибка
  //   error,          // Объект ошибки
  //   isSuccess,      // Успешно ли завершилась
  //   reset,          // Сбросить состояние мутации
  // }] = useInsertNotesMutation();

  const fetch = useCallback(async () => {
    // const { selectedAccounts } = routeState.filter

    // if (!selectedAccounts.length) return

    // dispatch(setLoading(true))

    // dispatch(setParams())

    try {
      // const params: IRouteParams = {
      //   criteria: routeState.params.criteria,
      //   options: routeState.params.options,
      // }

      const response = await getNotes().unwrap()
      dispatch(setData(response))
    } catch (error) {
      // Отправка в Sentry
      console.error('Fetch routes error:', error)
      // sendToSentry(error) - добавьте вашу реализацию
    } finally {
      // dispatch(setLoading(false))
    }
  }, [dispatch, getNotes])

  useEffect(() => {
    if (data) {
      dispatch(setData(data))
    }
  }, [data, dispatch]) // Сработает при каждом изменении data // data обновляется даже при useLazyGetNotesQuery

  const insert = useCallback(async () => {
    // const { selectedAccounts } = routeState.filter

    // if (!selectedAccounts.length) return

    // dispatch(setLoading(true))

    // dispatch(setParams([{ title: 'fdssdf', content: 'blablabalbalbal blab alblab lab lba' }]))
    console.log('noteState.filter!!', noteState.filter)
    const { title, content } = noteState.filter
    const recs = [{ title, content }] as INoteRecs[]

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
      // dispatch(setLoading(false))
    }
  }, [dispatch, insertNotes])

  const reset = useCallback(() => {
    dispatch(setReset())
  }, [dispatch])

  const handleSetFilter = useCallback(
    (filter: Partial<INoteFilter>) => {
      dispatch(setFilter(filter))
    },
    [dispatch],
  )

  return {
    isLoading,
    isFetching,
    data: noteState.data, // ...noteState,
    filter: noteState.filter, // ...noteState,
    reset,
    setFilter: handleSetFilter,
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
