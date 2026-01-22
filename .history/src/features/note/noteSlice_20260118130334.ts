import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { INote, INoteData } from '../../entities/note'

interface RouteState {
  isLoading: boolean
  // filter: IRouteFilter
  // params: IRouteParams
  data: INoteData
  // headers: IHeader[]
  // result: IClientRateResult
  // singleMasks: IRouteSingleMasks
  // formSet: IRoutesSetForm
  // gtAction: IRouteGTAction
}

const initialState: RouteState = {
  isLoading: false,
  isLoadingReserve: false,
  filter: { ...ROUTE_FILTER },
  params: { ...ROUTE_PARAMS },
  data: { ...ROUTE_DATA },
  headers: [...HEADERS],
  result: { ...CLIENT_RATE_RESULT },
  singleMasks: { ...ROUTE_SINGLE_MASKS },
  formSet: { ...ROUTES_SET_FORM },
  gtAction: { ...ROUTE_GT_ACTION },
}

export const routeSlice = createSlice({
  name: 'route',
  initialState,
  reducers: {
    reset: (state) => {
      state.filter = { ...ROUTE_FILTER }
    },
    resetDialog: (state) => {
      state.formSet = { ...ROUTES_SET_FORM }
      state.result = { ...CLIENT_RATE_RESULT }
      state.gtAction = { ...ROUTE_GT_ACTION }
    },
    setFilter: (state, action: PayloadAction<Partial<IRouteFilter>>) => {
      state.filter = { ...state.filter, ...action.payload }
    },
    setParams: (state) => {
      const { selectedAccounts, selectedCountries, selectedNetworks } = state.filter

      state.params = {
        criteria: {
          ...ROUTE_PARAMS_CRITERIA,
          client_id: selectedAccounts.map((a: IComboboxN) => a.value),
          mcc: selectedCountries.map((a: IComboboxN) => a.value),
          mnc: selectedNetworks.map((a: IComboboxNet) => [`${a.mcc},${a.value}`]),
          rule: ROUTE_RULE_LOOSING,
        },
        options: ROUTE_PARAMS_OPTIONS,
      }
    },
    setData: (state, action: PayloadAction<IRouteData>) => {
      state.data = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setLoadingReserve: (state, action: PayloadAction<boolean>) => {
      state.isLoadingReserve = action.payload
    },
  },
})

export const { reset, resetDialog, setFilter, setParams, setData, setLoading, setLoadingReserve } = routeSlice.actions

export default routeSlice.reducer
