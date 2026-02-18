/**
 * Main Application Component
 * This component sets up the routing for the application.
 * It includes routes for the Home and About pages.
 * It also includes a Navbar component for navigation.
 * Uses React Router for client-side routing.
 * Imports necessary components and styles.
 * @returns {JSX.Element} The main application component with routing.
 */

import logo from "./logo.svg";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; 

function App() {
  return (    
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
