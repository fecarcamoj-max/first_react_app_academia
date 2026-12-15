import {Routes, Route} from "react-router-dom"
import Home from "./pages/Home";
import Content from "./pages/Content";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/content" element={<Content />} />
      </Routes>
    </>
    
  )
}

export default App;

