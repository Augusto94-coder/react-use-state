/* import React, { useState } from "react"; */
/* import languages from "./components/language";  */
import ButtonsList from "./components/ButtonsList";
/* import LanguageCard from "./components/LanguageCard"; */
import './App.css'


function App() {
  
  return (
    <div className="container">
      <h1>Learn Web Development</h1>
      <ButtonsList />
    </div>
  );



  /* const [selectedLang, setSelectedLang] = useState(languages[0]);

  return (
    <div className="container">
      <h1>Learn Web Development</h1>
      
      
      <ButtonsList 
        languages={languages} 
        selectedId={selectedLang.id}
        onSelect={setSelectedLang} 
      />

      
      <LanguageCard 
        title={selectedLang.title} 
        description={selectedLang.description} 
      />
    </div>
  ); */
}

export default App
