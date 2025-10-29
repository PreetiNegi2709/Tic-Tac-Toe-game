import { useState } from "react";
import GameBoard from "../components/GameBoard";
import Player from "../components/Player";
import Log from "../components/Log";
import { WINNING_COMBINATIONS } from "./winningCombinations.js";
import GameOver from "../components/GameOver.jsx";

const INITIAL_PLAYER = {
  X: "Player 1",
  O: "Player 2",
};

const INITIAL_GRID = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const derivedGameBoard = (gameTurns) => {
  let gameBoard = [...INITIAL_GRID.map((row) => [...row])];
  for (const turn of gameTurns) {
    // { square: { row: rowIndex, col: colIndex }, player: currectPlayer }
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  return gameBoard;
};

const derivedActivePlayer = (gameTurns) => {
  let derivedPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    derivedPlayer = "O";
  }
  return derivedPlayer;
};

const derivedWinner = (gameBoard, players) => {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
    }
  }
  return winner;
};

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players, setPlayers] = useState(INITIAL_PLAYER);

  const activePlayer = derivedActivePlayer(gameTurns);
  const gameBoard = derivedGameBoard(gameTurns);
  const winner = derivedWinner(gameBoard, players);
  const isDraw = gameTurns.length === 9 && !winner;

  const handleSelectSquare = (rowIndex, colIndex) => {
    // setActivePlayer((prevActive) => (prevActive === "X" ? "O" : "X"));
    setGameTurns((prevTurns) => {
      let currectPlayer = derivedActivePlayer(prevTurns);

      const updatedGameTurn = [
        { square: { row: rowIndex, col: colIndex }, player: currectPlayer },
        ...prevTurns,
      ];
      console.log(updatedGameTurn);
      return updatedGameTurn;
    });
  };

  const handlerRematch = () => {
    setGameTurns([]);
  };

  const handlerPlayerNameChange = (symbol, newName) => {
    setPlayers((prevPlayerNames) => {
      return {
        ...prevPlayerNames,
        [symbol]: newName,
      };
    });
  };

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName={INITIAL_PLAYER.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onChangeName={handlerPlayerNameChange}
          />
          <Player
            initialName={INITIAL_PLAYER.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onChangeName={handlerPlayerNameChange}
          />
        </ol>
        {(winner || isDraw) && (
          <GameOver winner={winner} onRematch={handlerRematch} />
        )}
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
      {/* rules */}
    </main>
  );
}

export default App;
