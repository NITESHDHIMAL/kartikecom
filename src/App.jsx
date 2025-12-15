import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import Contatct from "./pages/Contatct";
import Layout from "./components/Layout";
import Blog from "./pages/Blog";

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contatct />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
