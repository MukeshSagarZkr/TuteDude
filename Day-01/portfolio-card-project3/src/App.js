import './App.css';
import PortfolioCard from './components/PortfolioCard'; 


/*
  PrortfolioCart( main container)
  - Header (title section)
  - Avatar (profile image)
  - PersonalInfo (name, role, location)
  - Bio (description text) 
*/

function App() {
  return (
    <div className="App">
      <PortfolioCard />
    </div>
  );
}

export default App;
