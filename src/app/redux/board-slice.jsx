import { createSlice } from "@reduxjs/toolkit";

export const BoardSlice = createSlice({
    name: "board",
    initialState: {},
    reducers: {
        setBoardLayout: (state, action) => {
            return action.payload
        }
    }
})

export const {setBoardLayout} = BoardSlice.actions;
export default BoardSlice.reducer;