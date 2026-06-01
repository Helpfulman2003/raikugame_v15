import React, { useState } from 'react';
import './App.css';
import Heading from './components/Heading/Heading';
import Board from './components/Board/Board';
import { useSelector } from 'react-redux/es/hooks/useSelector';
import { rootState } from './components/interface';
import BackgroundShader from './components/BackgroundShader';
import DragonEffect2D from './components/DragonEffect2D';

function App() {
  const board = useSelector((state: rootState) => state.board.board)
  return (
    <div className="App">
      <BackgroundShader />
      <DragonEffect2D />
      <Heading type="h1" text="Raiku Wordle"/>
      <div className="board-container">
        <Board board={board}/>
      </div>
    </div>
  );
}

export default App;
