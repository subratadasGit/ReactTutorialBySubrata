import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Counter from "./component/Counter";

function App() {

function hello(){
  return "Hello Student Akash"
}


  return (
    <>
      <p>{hello()}</p>
      <Counter></Counter>
    </>
  );
}

export default App;
