import './App.css'

let currentTime = new Date().getHours()
let bgColor = "white";
console.log(currentTime)

if(currentTime >= 20 || currentTime <= 7){
  bgColor = "darkblue";
}


function App() {

  return (
      <div style={{ backgroundColor: bgColor }}>
        <p>DARK MODE</p>
      </div>

  )
}

export default App
