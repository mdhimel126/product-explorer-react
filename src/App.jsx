import {useState} from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Products from "./pages/Product";

import "./App.css"

function App(){
  const [search,setSearch]= useState("");

  return (
    <>
    <Navbar search={search} setSearch={setSearch} />

    <main>
      <Home/>
      <Products search={search} />
    </main>

    <footer className="footer">
      <h3>Product Explorer</h3>
      <p>Built with React.js and Vite</p>
      <p>© 2026 Product Explorer</p>
    </footer>

    </>
  );
}

export default App;