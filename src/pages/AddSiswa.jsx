import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddSiswa() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nama_siswa: "",
    alamat_siswa: "",
    tanggal_lahir: "",
    jurusan_siswa: "",
  });

  const API_URL = "http://localhost:3000/siswa";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, form);
      alert("Data siswa berhasil ditambahkan!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menambahkan data siswa.");
    }
  };

  return (
    <div className="container">
      <h3 className="mb-3">Tambah Siswa</h3>

      <form onSubmit={handleSubmit} className="card p-3">
        <input
          className="form-control mb-2"
          placeholder="Nama Siswa"
          name="nama_siswa"
          required
          value={form.nama_siswa}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          placeholder="Alamat"
          name="alamat_siswa"
          required
          value={form.alamat_siswa}
          onChange={handleChange}
        />

        <input
          type="date"
          className="form-control mb-2"
          name="tanggal_lahir"
          required
          value={form.tanggal_lahir}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          placeholder="Jurusan"
          name="jurusan_siswa"
          required
          value={form.jurusan_siswa}
          onChange={handleChange}
        />

        <button className="btn btn-primary">Simpan</button>
      </form>
    </div>
  );
}
