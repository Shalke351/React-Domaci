import Products from "./components/Products";
import {useState} from "react";


function clickOnButton() {
    console.log("clicked");
}

function App() {

    let [name,setName] = useState("Hello");
    let [tax, setTax] = useState(0);

  return (
      <>
        <Products tax={tax} />

          <button onClick={clickOnButton}>{name}</button>

          <input type="text" onInput={ (e)=>setName(e.target.value) } />
          <input type="text" onInput={ (e)=>setTax(e.target.value) } />
      </>
  );
}

export default App;
