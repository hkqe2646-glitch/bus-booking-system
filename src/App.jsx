

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./Components/Register";
import Select from "./Components/Select";
import Details from "./Components/Details";
import Final from "./Components/Final";
import Bookings from "./Components/Bookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/buses" element={<Select />} />
        <Route path="/details" element={<Details />} />
        <Route path="/success" element={<Final />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;