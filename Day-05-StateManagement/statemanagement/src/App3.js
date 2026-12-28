import React , {useState, UseState} from 'react';

//import useState from React
// call useState inside our function with an initial value
// get back two things in our array
// use array destructuring to get the current value and the function to update it
// use them to make out UI interactive

// const [currentValue, updateFunction] = useState(initialValue);

function App() {

  const [count, setCount] = useState(0);
  console.log('Current Count : ', count);
  console.log('Update Function  : ' ,setCount);
  return (
    <div>
      <h1>My Task App</h1>      
      <p>Count : {count}</p>
      <button onClick={() => setCount(count+1)}>Click Me! </button>
    </div>
  );
}

export default App;
