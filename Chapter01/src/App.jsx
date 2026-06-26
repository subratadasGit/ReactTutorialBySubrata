import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { useState } from "react";
function App() {
  const [catData, setCatData] = useState([]);
  const [err , seterr] = useState(true)
  async function fetchcatData() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json();
    setCatData(data);
    console.log(data);
    seterr(false)
  }

  return (
    <>
      <button onClick={fetchcatData}> fetch data </button>
      {err==false && catData.map((items) => (
         <li key={items.id}>{items.body}</li>
      ))}
    </>
  );
}

export default App;
