import { configureStore } from '@reduxjs/toolkit'
import boardReducer from './board-slice'
import playerReducer from './player-slice'

export default configureStore({
    reducer: {
        board: boardReducer,
        players: playerReducer,
    }
})