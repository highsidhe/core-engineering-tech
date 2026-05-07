import { createSlice } from "@reduxjs/toolkit";

export const BoardSlice = createSlice({
    name: "board",
    initialState: {
        opponents: 0,
        startFirst: false,
        boardConfig: {}
    },
    reducers: {
        setBoardLayout: (state, action) => {
            state = action.payload
        }
    }
})

export const {setBoardLayout} = BoardSlice.actions;
export default BoardSlice.reducer;