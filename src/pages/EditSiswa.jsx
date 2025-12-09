import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSiswa() {
  const navigate = useNavigate();
  const { kode_siswa } = useParams();

  const [form, setForm] = useState({
    nama_siswa: "",
    alamat_siswa: "",
    tanggal_lahir: "",
    jurusan_siswa: "",
  });

  const API_URL = "http://localhost:3000/siswa";

  useEffect(() => {
    axios.get(`${API_URL}/${kode_siswa}`).then((res) => {
      const data = res.data;
      setForm({
        nama_siswa: data.nama_siswa,
        alamat_siswa: data.alamat_siswa,
        tanggal_lahir: data.tanggal_lahir.substring(0, 10),
        jurusan_siswa: data.jurusan_siswa,
      });
    });
  }, [kode_siswa]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/${kode_siswa}`, form);
      alert("Data siswa berhasil diperbarui!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat memperbarui data siswa.");
    }
  };

  return (
    <div className="container">
      <h3 className="mb-3">Edit Siswa</h3>

      <form onSubmit={handleSubmit} className="card p-3">
        <input
          className="form-control mb-2"
          name="nama_siswa"
          placeholder="Nama Siswa"
          value={form.nama_siswa}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="alamat_siswa"
          placeholder="Alamat"
          value={form.alamat_siswa}
          onChange={handleChange}
        />

        <input
          type="date"
          className="form-control mb-2"
          name="tanggal_lahir"
          placeholder="Tanggal Lahir"
          value={form.tanggal_lahir}
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="jurusan_siswa"
          placeholder="Jurusan"
          value={form.jurusan_siswa}
          onChange={handleChange}
        />

        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
