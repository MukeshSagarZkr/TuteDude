import React , {useState, UseState} from 'react';

//import useState from React
// call useState inside our function with an initial value
// get back two things in our array
// use array destructuring to get the current value and the function to update it
// use them to make out UI interactive

// const [currentValue, updateFunction] = useState(initialValue);

function App() {

  const [newTask, setNewTask] = useState('');
  console.log('Component rebdered! Current input : ', newTask);
  return (
    <div>
      <h1>My Task App</h1>      
      <input value={newTask} placeholder="Enter a Task ..." />
      <button>Add Task</button>
    </div>
  );
}

export default App;

// No chnage in the text that is displayed but at the backend the values are updated