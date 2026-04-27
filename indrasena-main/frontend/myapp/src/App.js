import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/pages/login";
import Register from "./components/pages/register";
import VikshanaMatrimony from "./components/home";
import Home from "./components/h";
import ContactUs from "./components/pages/contact/contact";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<VikshanaMatrimony />} />
        <Route path="/h" element={<Home />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </Router>
  );
}

export default App;