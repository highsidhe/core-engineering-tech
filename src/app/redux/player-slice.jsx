import { createSlice } from "@reduxjs/toolkit";
import _ from 'lodash'
import { DEFAULT_TILE_LIMIT } from '../models/tiles'

export const PlayerSlice = createSlice({
    name: "player",
    initialState: {
      players: {},
      order: []
    },
    reducers: {
        distributeTiles:  (state, action) => {
          for (let index = 0; index < DEFAULT_TILE_LIMIT; index++) {
            state.order.forEach((actor) => {
              state.players[actor].tiles.push(action.payload[0]);
              action.payload.shift(0,1);
            })
          }

          return state;
        },
        setPlayers: (state, action) => {
          let order = []
          const players = {}
          // add the player
          players['player'] = {
            tiles: [],
            score: 0
          }

          order.push('player')

          // add the opponents
          for (let index = 1; index < action.payload.numOpponents; index++) {
            const oppNum = `opponent ${index}`
            players[oppNum] = {
              tiles: [],
              score: 0
            }
            order.push(oppNum)
          }

          // check order
          if (action.payload.startFirst !== true) {
            order = _.shuffle(order)
          }
            return { players, order }
        }
    }
})

export const {setPlayers, distributeTiles} = PlayerSlice.actions;
export default PlayerSlice.reducer;