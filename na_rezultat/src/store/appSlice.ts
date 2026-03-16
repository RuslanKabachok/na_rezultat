import { createSlice } from '@reduxjs/toolkit'

interface AppState {
    isReady: boolean
}

const initialState: AppState = {
    isReady: false,
}

const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setReady(state) {
            state.isReady = true
        },
    },
})

export const { setReady } = appSlice.actions
export default appSlice.reducer
