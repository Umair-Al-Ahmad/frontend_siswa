import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../pages/Home";
import AddSiswa from "../pages/AddSiswa";
import EditSiswa from "../pages/EditSiswa";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddSiswa />} />
        <Route path="/edit/:kode_siswa" element={<EditSiswa />} />
      </Routes>
    </BrowserRouter>
  );
}
