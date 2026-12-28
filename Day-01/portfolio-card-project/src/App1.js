import './App.css';

function App() {
  const name = "Alex";
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="App">
       <h1>My React Journey Begins !!!</h1>
       <p>Hello, {name}!</p>
       <p>Current Year: {currentYear}</p>
    </div>
  );
}

export default App;
