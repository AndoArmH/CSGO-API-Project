import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Agents from './Agents';
import TAgents from './TAgents';
import CTAgents from './CTAgents';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Agents />} />
          <Route path="/t-agents" element={<TAgents />} />
          <Route path="/ct-agents" element={<CTAgents />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;