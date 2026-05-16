import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setBoardLayout } from "../redux/board-slice";
import { setPlayers } from "../redux/player-slice";

function GameStart() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [boardLayoutType, setBoardLayoutType] = React.useState("default")
    const [numOpponents, setNumOpponents] = React.useState(4)
    const [startFirst, setStartFirst] = React.useState(false)

        useEffect(() => {
            fetch(`/layouts/${boardLayoutType}.json`)
            .then(response=>response.json())
            .then(data=> {
							const boardConfig = {
								opponents: numOpponents,
								startFirst: startFirst,
								boardConfig: data
							}
							dispatch(setBoardLayout(boardConfig))
              dispatch(setPlayers({ numOpponents, startFirst }))
						})
            .catch(err => console.log(err));
        }, [boardLayoutType])


    const startGame = () => {
        navigate("/start")
    }

    // TODO: allow a user to select:
    // 1. how many opponents they want to play against (default: 4)
    // 2. what board variation they want to play on (default: default)
    // 3. start first (default: false)
    return (
        <button onClick={startGame}>Start Game</button>
    )
}

export default GameStart;