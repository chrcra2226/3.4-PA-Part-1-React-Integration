import React, { useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState("");
  const [displayText, setDisplayText] = useState("Hello World");

  const handleClick = () => {
    setDisplayText(messages);
  };

  return (
    <div className="App">
        
        <h1>React Message App</h1>
        
        <label>Message to Display:</label><br />
        
        <input
          type="text"
          value={messages}
          onChange={(e) => setMessages(e.target.value)}
        /><br /><br />
        
        <button onClick={handleClick}>Display Message</button>
        
        <h2>{displayText}</h2>
    </div>
  );
}

export default App;