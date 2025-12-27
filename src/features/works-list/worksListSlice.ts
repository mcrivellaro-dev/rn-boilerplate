import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store'

// Define a type for the slice state
export interface WorksListState {
    value: []
}

// Define the initial state using that type
// const initialState: CounterState = {
//     value: 0
// }

export const worksListSlice = createSlice({
    name: 'worksList',
    initialState: {
        value: []
    },
    reducers: {
        // setWorksList: state => {
        //     // Redux Toolkit allows us to write "mutating" logic in reducers. It
        //     // doesn't actually mutate the state because it uses the Immer library,
        //     // which detects changes to a "draft state" and produces a brand new
        //     // immutable state based off those changes
        //     state.value += 1
        // },
        // decrement: state => {
        //     state.value -= 1
        // },
        setWorksList: (state, action: PayloadAction<[]>) => {
            state.value = action.payload
        }
    }
})

// Action creators are generated for each case reducer function
export const { setWorksList } = worksListSlice.actions

export default worksListSlice.reducer