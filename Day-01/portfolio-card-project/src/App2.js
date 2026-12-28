import './App.css';

function App() {
  const studentName = "Alex";
  const favoriteColor = "blue";
  const age = 25;
  
  return (
    <div className="App">
       <h1>Hello, {studentName}!</h1>
       <p>Favorite Color: {favoriteColor}</p>
       <p>Age: {age}</p>
    </div>
  );
}

export default App;