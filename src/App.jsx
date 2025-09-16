import { useState } from "react";
import { Menu } from "./data/menu.jsx";
import { MenuGrid } from "./components/MenuGrid.jsx";

import "./App.css";

function App() {
  return (
    <>
      <MenuGrid data={Menu} />
    </>
  );
}

export default App;
