import React, { useEffect } from "react";
import store from "../redux/store";
import { useSelector, useDispatch } from "react-redux";
import './board.css'
import { shuffleTiles, DEFAULT_TILES } from '../models/tiles'
import { distributeTiles } from "../redux/player-slice";


function Board() {
    const dispatch = useDispatch();

  // set up the tiles
  const tiles = shuffleTiles(DEFAULT_TILES);

  // deal tiles to players
  dispatch(distributeTiles(tiles));
  

  // set up the board
  const boardLayout = useSelector((state) => state.board)

  const { DL, DW, TL, TW } = boardLayout.boardConfig.squares;

  const rows = []
  const grid = []

  for (let colIndex = 1; colIndex <= boardLayout.boardConfig.width; colIndex++) {
    for (let rowIndex = 1; rowIndex <= boardLayout.boardConfig.height; rowIndex++) {
      // check for double/triple letters and words for the item
      let itemClass="standard"

      if (DL.includes(`${colIndex}-${rowIndex}`)) itemClass = 'DL';
      else if (DW.includes(`${colIndex}-${rowIndex}`)) itemClass = 'DW';
      else if (TL.includes(`${colIndex}-${rowIndex}`)) itemClass = 'TL';
      else if (TW.includes(`${colIndex}-${rowIndex}`)) itemClass = 'TW';
      
      grid.push(<div className={itemClass}>{colIndex}-{rowIndex}</div>)
    }    
  }
  
    return (
        <div className="grid grid-cols-15 add">
          {grid}
        </div>
    )
}

export default Board;