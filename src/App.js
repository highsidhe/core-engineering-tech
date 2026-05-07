import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";
import GameStart from './app/pages/game-start';
import Board from './app/pages/board';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameStart />} />
        <Route path="/start" element={<Board />} />
      </Routes>
    </BrowserRouter>
  );
}
