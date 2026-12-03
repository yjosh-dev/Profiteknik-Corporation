import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import LandingPage from "./page/LandingPage";

function App() {
  return (
    <BrowserRouter>
       <Routes>
         <Route path={"/"} element={<LandingPage/>}></Route>
       </Routes>
    </BrowserRouter>
  );
}

export default App;
