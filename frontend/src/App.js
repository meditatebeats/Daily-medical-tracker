import React from 'react';
import './App.css';
import LeftSidebar from './LeftSidebar';
import MainPanel from './MainPanel';
import RightSidebar from './RightSidebar';

function App() {
  return (
    <div className="App">
      <LeftSidebar />
      <MainPanel />
      <RightSidebar />
    </div>
  );
}

export default App;
