import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import TrainingSection from './components/TrainingPrograms';
import MembersList from './components/MembersList';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Routes>
          <Route path="/" element={<TrainingSection />} />
          <Route path="/members" element={<MembersList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;




