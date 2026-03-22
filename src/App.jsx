import React from "react";
import  { ContactsProvider } from "./components";
import "./App.css";
const App = () => {
  return (
    // <div className='app'>
    //   <ContectList/>
    // </div>
    <ContactsProvider>
      <App/>
    </ContactsProvider>
  );
};

export default App;
