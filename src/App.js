import './App.css';
import React from 'react';
import FirstLevelComp from './components/firstLevelComp';

const userContext=React.createContext();
const facultyContext=React.createContext();

function App() {

  return (
    <div className="App">
      <userContext.Provider value={"semon hany"}>
        <facultyContext.Provider value={"FCI"}>
          <FirstLevelComp/>
        </facultyContext.Provider>
      </userContext.Provider>
    </div>
  );
}

export default App;
export {userContext, facultyContext};