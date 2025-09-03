import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import AboutMe from "./components/AboutMe";
import "./App.css";
import Animation from "./pages/Animation.jsx";
import Art from "./pages/Art.jsx";
import Act from "./pages/Act.jsx";


export default function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        color: "#111",
        textAlign: "center",
      }}
    >
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AboutMe />} />
        <Route path="/animations" element={<Animation />} />
        <Route path="/art" element={<Art />} />
        <Route path="/act" element={<Act />} />
      </Routes>

    </div>
    
  );
}
