import "./App.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./component/Layout";
import Beranda from "./pages/Beranda";
import Layanan from "./pages/Layanan";
import Kontak from "./pages/Kontak";
import Edukasi from "./pages/Edukasi";
import Tentang from "./pages/Tentang";
import Jelantah from "./pages/Jelantah";
import TepungAmpas from "./pages/TepungAmpas";
import Roti from "./pages/Roti";

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/edukasi" element={<Edukasi />} />
          <Route path="/kontak" element={<Kontak />} />
          <Route path="/edukasi/jelantah" element={<Jelantah />} />
          <Route path="/edukasi/tepungampas" element={<TepungAmpas />} />
          <Route path="/edukasi/roti" element={<Roti />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
