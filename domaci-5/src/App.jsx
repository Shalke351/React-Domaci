import AllVideos from "./Components/AllVideos";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";

import Video from "./Components/Video";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/video/:id" element={<Video />} />
        </Routes>
      </BrowserRouter>

      {/* <AllVideos /> */}
    </div>
  );
}

export default App;
