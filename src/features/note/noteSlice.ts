import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { type INote, type INoteData, type INoteRecs, type INoteFilter, NOTE_FILTER, NOTE } from '../../entities/note'

interface NoteState {
  // isLoading: boolean
  // isFetching: boolean
  filter: INoteFilter
  params: INoteRecs[]
  data: INote[]
  // headers: IHeader[]
  // result: IClientRateResult
  // singleMasks: IRouteSingleMasks
  // formSet: IRoutesSetForm
  // gtAction: IRouteGTAction
}

const initialState: NoteState = {
  // isLoading: false,
  // isFetching: false,
  filter: { ...NOTE_FILTER },
  params: [],
  data: [],
  // headers: [...HEADERS],
  // result: { ...CLIENT_RATE_RESULT },
  // singleMasks: { ...ROUTE_SINGLE_MASKS },
  // formSet: { ...ROUTES_SET_FORM },
  // gtAction: { ...ROUTE_GT_ACTION },
}

export const noteSlice = createSlice({
  name: 'note',
  initialState,
  reducers: {
    setReset: (state) => {
      console.log('------------RESET-------------------')
      state.filter = { ...NOTE_FILTER }
    },
    setFilter: (state, action: PayloadAction<Partial<INoteFilter>>) => {
      console.log('action.payload', action.payload)
      state.filter = { ...state.filter, ...action.payload }
    },
    // resetDialog: (state) => {
    //   state.formSet = { ...ROUTES_SET_FORM }
    //   state.result = { ...CLIENT_RATE_RESULT }
    //   state.gtAction = { ...ROUTE_GT_ACTION }
    // },
    setParams: (state, action: PayloadAction<INoteRecs[]>) => {
      // const { selectedAccounts, selectedCountries, selectedNetworks } = state.filter

      state.params = action.payload
      //   criteria: {
      //     ...ROUTE_PARAMS_CRITERIA,
      //     client_id: selectedAccounts.map((a: IComboboxN) => a.value),
      //     mcc: selectedCountries.map((a: IComboboxN) => a.value),
      //     mnc: selectedNetworks.map((a: IComboboxNet) => [`${a.mcc},${a.value}`]),
      //     rule: ROUTE_RULE_LOOSING,
      //   },
      //   options: ROUTE_PARAMS_OPTIONS,
      // }
    },
    setData: (state, action: PayloadAction<INoteData>) => {
      state.data = action.payload.data
    },
    // setLoading: (state, action: PayloadAction<boolean>) => {
    //   state.isLoading = action.payload
    // },
    // setFetching: (state, action: PayloadAction<boolean>) => {
    //   state.isFetching = action.payload
    // },
  },
})

export const { setData, setFilter, setParams, setReset } = noteSlice.actions

export default noteSlice.reducer
