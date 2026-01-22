import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useGetRoutesMutation } from '../services/api/routeApi'
import {
  reset,
  resetDialog,
  setFilter,
  setParams,
  setData,
  setLoading,
  setLoadingReserve,
} from '../stores/slices/routeSlice'
import type { RootState } from '../stores/store'
import type { IRouteParams } from '../entities/pages/route'

export const useRoute = () => {
  const dispatch = useDispatch()
  const [getRoutes] = useGetRoutesMutation()
  
  const routeState = useSelector((state: RootState) => state.route)
  
  const fetchRoutes = useCallback(async () => {
    const { selectedAccounts } = routeState.filter
    
    if (!selectedAccounts.length) return
    
    dispatch(setLoading(true))
    dispatch(setLoadingReserve(true))
    
    dispatch(setParams())
    
    try {
      const params: IRouteParams = {
        criteria: routeState.params.criteria,
        options: routeState.params.options,
      }
      
      const response = await getRoutes(params).unwrap()
      dispatch(setData(response))
    } catch (error) {
      // Отправка в Sentry
      console.error('Fetch routes error:', error)
      // sendToSentry(error) - добавьте вашу реализацию
    } finally {
      dispatch(setLoading(false))
    }
  }, [dispatch, getRoutes, routeState.filter, routeState.params])
  
  const handleReset = useCallback(() => {
    dispatch(reset())
  }, [dispatch])
  
  const handleResetDialog = useCallback(() => {
    dispatch(resetDialog())
  }, [dispatch])
  
  const handleSetFilter = useCallback((filter: Partial<IRouteFilter>) => {
    dispatch(setFilter(filter))
  }, [dispatch])
  
  return {
    // State
    isLoading: routeState.isLoading,
    isLoadingReserve: routeState.isLoadingReserve,
    filter: routeState.filter,
    params: routeState.params,
    data: routeState.data,
    headers: routeState.headers,
    result: routeState.result,
    singleMasks: routeState.singleMasks,
    formSet: routeState.formSet,
    gtAction: routeState.gtAction,
    
    // Actions
    fetch: fetchRoutes,
    reset: handleReset,
    resetDialog: handleResetDialog,
    setFilter: handleSetFilter,
  }
}