import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Prestasi from "./pages/Prestasi";
import Berita from "./pages/Berita";
import Alumni from "./pages/Alumni";
import Karier from "./pages/Karier";
import Galeri from "./pages/Galeri";
import Kontak from "./pages/Kontak";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="profil" element={<Profil />} />
        <Route path="prestasi" element={<Prestasi />} />
        <Route path="berita" element={<Berita />} />
        <Route path="alumni" element={<Alumni />} />
        <Route path="karier" element={<Karier />} />
        <Route path="galeri" element={<Galeri />} />
        <Route path="kontak" element={<Kontak />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
