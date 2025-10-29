import React, { useState } from "react";

const Player = ({ initialName, symbol, isActive, onChangeName }) => {
  const [isEditting, setIsEditting] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  const handlerEditClick = () => {
    setIsEditting((editing) => !editing);
    // need to ask
    if (isEditting) {
      onChangeName(symbol, playerName);
    }
  };

  const HandleChangeName = (e) => {
    setPlayerName(e.target.value);
  };

  //   JSX logics
  let dynamicPlayerNameTag = <span className="player-name">{playerName}</span>;
  let dynamicBtn = "Edit";
  if (isEditting) {
    dynamicPlayerNameTag = (
      <input
        required
        value={playerName}
        className="player-name"
        onChange={HandleChangeName}
      />
    );
    dynamicBtn = "Save";
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {dynamicPlayerNameTag}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handlerEditClick}>{dynamicBtn}</button>
    </li>
  );
};

export default Player;
