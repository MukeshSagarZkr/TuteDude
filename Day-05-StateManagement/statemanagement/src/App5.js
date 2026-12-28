import React , {useState} from 'react';

//import useState from React
// call useState inside our function with an initial value
// get back two things in our array
// use array destructuring to get the current value and the function to update it
// use them to make out UI interactive

// const [currentValue, updateFunction] = useState(initialValue);

function App() {

  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState([]);  // empty array

  console.log('component rendered !');
  console.log('Current task : ',tasks);
  console.log('Current new taks : ',newTask);

  const handleAddTask = () => {

    if (newTask.trim())
    {
    console.log('Adding task : ', newTask);
    // for now just clear the input
    // ... is spread array, takes the old values
    setTasks([...tasks,newTask]);
    setNewTask('');
    }
  }

  console.log('component rendered! current input : ', newTask);
  return (
    <div>
      <h1>My Task App</h1>      
      <input value={newTask} placeholder="Enter a Task ..." 
       onChange={(e)=>setNewTask(e.target.value)}/>
      <button onClick ={handleAddTask}>Add Task</button>

      <ul>
        {tasks.map((task,index)=> (
            <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;


/*
THis is conrolled component, react against actions
*/