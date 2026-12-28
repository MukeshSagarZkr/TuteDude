// 1. Import Statements(is needed to import React and CSS files)
import './App.css';

// 2. Component function (always starts with capital letters)
function App() {
 
    // 3. javascript logic goes here

    const message = "Welcome to my React Component!"

    // 4. return JSX code goes here (HTML like code)
    return (
        <div className="App">
            <h1>{message}</h1>
        </div>
    )
}

// 5. Export statement (is needed to export the component so that orther files can use it)
export default App;