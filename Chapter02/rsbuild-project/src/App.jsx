import "./App.css";
import axios from "axios";
import { useState } from "react";
import UseEffectExample from "./components/useEffectExample";
const App = () => {
  const [comments, setComments] = useState([]);
  async function fetchData() {
    const res = await axios.get(
      "https://jsonplaceholder.typicode.com/comments",
    );
    setComments(res.data);
    console.log(res.data);
  }

  return (
    <>
      <p
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Hello Sayani are you okay ?
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button onClick={fetchData}> Click me !</button>

        <ul>
          {comments.map((items) => {
            return <li key={items.id}>{items.name}</li>;
          })}
        </ul>
      </div>
      <UseEffectExample />
    </>
  );
};

export default App;
