import React, {useState, useEffect} from 'react';

// Foundation Pattern for Data Fetching
// useEffect Usage  -> To fetch user data from api

function App() {
  const [user,setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [secondsOnPage, setSecondsOnPage] = useState(0);

  const fetchUser = async ()=> {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
      if (!response.ok) {
        throw new Error(`Htpp error! status: ${response.status}`);        
      }
      const userData = await response.json();
      setUser(userData);
      setLoading(false);
    }catch(err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(()=>{
    fetchUser();
  },[]) ;    // call only once , not for every refresh

  useEffect(()=>{
    if (user) {
      document.title = `Profiles $(user.name) || user.Dashboard`;
    }
    else{
      document.title = 'Loading ..... || User Dashboard'
    }
  },[user]);

  useEffect(()=> {
    const timer = setInterval(()=> {
      setSecondsOnPage(prev => prev+1);
    },1000);

    return ()=>{
      clearInterval(timer);
    };
  },[]);

  return (
    <div className="App">
      <h1>User Profile Dashboard</h1>
      <p style={{
        textAlign:'center',
        color:'#666',
        fontStyle:'italic',
        marginBottom:'20px'
      }}>

        Time On Page : {secondsOnPage} seconds
      </p>
      {error && (
          <div style={{color:'red', padding:'20px', border:'1px solod red'}}>
              <h2>Error !!</h2>
              <p>
              {error}
            </p>
          </div>
        )};

        {loading && !error && (
          <div style={{padding:'20px',textAlign:'Center'}}>
            <p>Loading Data ......</p>
          </div>
        )}

        {user && !loading && !error && (
          <div style={{padding:'20px', border:'1px solid #ccc', margin:'20px p'}}>
            <h2>User Information</h2>
            <p><strong>Name :</strong> {user.name}</p>
            <p><strong>E-Mail :</strong> {user.email}</p>
            <p><strong>Phone :</strong> {user.phone}</p>
            <p><strong>WebSite :</strong> {user.website}</p>
          </div>
        )}
    </div>
  );
}

export default App;

/*
  - state to store user data
  - state to track loading status
  - state to handle potential errors
  - a useEffect that runs only once when component mounts
  - a function to fetch data from JSON placholder API

  Sample data using the link : https://jsonplaceholder.typicode.com/users

  useEffect(()=> {})
  useEffect(()=> {},[])  
  useEffect(()=> {},[count,name])  
*/