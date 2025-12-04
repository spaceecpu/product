import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import GetAllProducts from "./pages/getallproducts";
import GetSingleProducts from "./pages/getsingleproducts";
import AddProducts from "./pages/add";
import Updateproducts from "./pages/update";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/allproducts" element={<GetAllProducts />} />
        <Route path="/product/:id" element={<GetSingleProducts />} />
        <Route path="/product/add" element={<AddProducts />} />
        <Route path="/product/up" element={<Updateproducts />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
