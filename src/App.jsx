import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Article from "./pages/Article";
import Login from "./pages/Login";
import AdminArticles from "./pages/AdminArticles";
import CreateArticle from "./pages/CreateArticle";
import EditArticle from "./pages/EditArticle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<Article />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/admin/articles" element={<AdminArticles />} />
        <Route path="/admin/articles/create" element={<CreateArticle />} />
        <Route path="/admin/articles/edit/:id" element={<EditArticle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;