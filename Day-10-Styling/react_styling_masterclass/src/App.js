import React from 'react';
import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Styling MasterClass</h1>
        <p>Building Beautifil Components</p>
      </header>

      <main className="main-content">
      <ProfileCard/>
      </main>
    </div>
  )
}

export default App;