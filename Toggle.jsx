import React, { useState } from "react";

function App() {
  const [Dark, setDark] = useState(false);

  const toggleTheme = () => setDark(prev => !prev);

  const styles = {
    height: "40vh",
    backgroundColor: Dark ? "black" : "white",
    
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "sans-serif",
    transition: "background-color 1s ease"
  };

  const buttonStyle = {
    padding: "10px 20px",
    marginTop: "20px",
    border: "1px solid gray",
    borderRadius: "25px",
    backgroundColor: Dark ? "indigo": 'Green',
    cursor: "pointer"
  };
  const head = {
    color : "556B2F",
    backgroundColor : 'black',
     borderRadius: "25px",
    border: "1px solid white",
    width : "200px"
  }

  return (
    <div style = {styles}>
      <h3 style = {head}>Background : {Dark ? "Black" : "White"}</h3>
      <button style = {buttonStyle} onClick = {toggleTheme}>
        SWITCH
      </button>
    </div>
  );
}

export default App;
