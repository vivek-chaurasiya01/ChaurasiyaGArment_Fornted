import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Page/Home";
import About from "./Page/About";
import Products from "./Page/Products";
import ProductDetail from "./Page/ProductDetail";
import ShopCategory from "./Page/ShopCategory";
import Contact from "./Page/Contact";
import Feedback from "./Page/Feedback";
import GetQuote from "./Page/GetQuote";
import Auth from "./Page/Auth";

import "./App.css";
import ScrollToTop from "./Component/ScrollToTop";
import Navbar from "./Component/Navbar";

function App() {
  return (
    <>
      <Router>
        <Navbar/>
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route
            path="/shop/:categorySlug/:subCategorySlug/:productId"
            element={<ProductDetail />}
          />
          <Route
            path="/shop/:categorySlug/:subCategorySlug"
            element={<ShopCategory />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
