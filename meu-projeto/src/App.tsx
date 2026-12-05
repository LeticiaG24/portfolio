import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projetos" element={<ProjectsPage />} />
      <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
      <Route path="*" element={<p>Página não encontrada.</p>} />
    </Routes>
  );
}