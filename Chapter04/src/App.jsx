import "./App.css";
import ExampleOfUseContext from "./components/exampleOfUseContext";

import { UserContext } from "./userContext";
import { useContext } from "react";
const App = () => {
  const user = useContext(UserContext);
  return (
    <div className="content">
      <ExampleOfUseContext />
      <p>{user[0].age}</p>
    </div>
  );
};

export default App;
