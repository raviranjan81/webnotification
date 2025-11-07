import { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import toast, { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Notifications from "./Notifications";
import Home from "./Home";

import './input.css';

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </>
  );
}

function AppInitializer() {
  const [loading, setLoading] = useState(true);


  return (
    <BrowserRouter>
        <App />
    </BrowserRouter>
  );
}



const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  < >
    <AppInitializer />
  </>
);
