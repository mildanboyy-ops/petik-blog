import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home/Home.jsx";
import Blog from "./pages/Blogs/Blogs.jsx";
import DetailBlog from "./pages/DetailBlog/DetailBlog.jsx";
import About from "./pages/About/About.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";
import News from "./pages/News/News.jsx";
import Footer from "./components/Footer/Footer.jsx";
import NavbarKu from "./components/NavbarKu/NavbarKu.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
    <NavbarKu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Blog />} />
        <Route path="/posts/:id" element={<DetailBlog />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:portal/:index" element={<News />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
