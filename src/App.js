import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import HomeIndex from './Components/HomePage/HomeIndex';
import CommitteIndex from './Components/Committe/CommitteIndex';
import ChiefGuestIndex from './Components/ChiefGuestPage/ChiefGuestIndex';

function App() {
  return (
  <Routes>
    <Route path="/" element={<HomeIndex />} />
    <Route path="/committe" element={<CommitteIndex />} />
    <Route path="/chief-guest" element={<ChiefGuestIndex />} />
  </Routes>
  );
}

export default App;
