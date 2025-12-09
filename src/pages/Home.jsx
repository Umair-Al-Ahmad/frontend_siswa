import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [siswa, setSiswa] = useState([]);
  const API_URL = "http://localhost:3000/siswa";

  const fetchSiswa = async () => {
    const res = await axios.get(API_URL);
    setSiswa(res.data);
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  const deleteSiswa = async (kode_siswa) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus siswa ini?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${kode_siswa}`);
      alert("Data siswa berhasil dihapus!");
      fetchSiswa();
    } catch (error) {
      alert("Terjadi kesalahan saat menghapus data.");
    }
  };

  return (
    <div className="container">
      <h3 className="mb-3">Data Siswa</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama</th>
            <th>Alamat</th>
            <th>Tgl Lahir</th>
            <th>Jurusan</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {siswa.map((item) => (
            <tr key={item.kode_siswa}>
              <td>{item.kode_siswa}</td>
              <td>{item.nama_siswa}</td>
              <td>{item.alamat_siswa}</td>
              <td>{item.tanggal_lahir.substring(0, 10)}</td>
              <td>{item.jurusan_siswa}</td>
              <td>
                <Link
                  to={`/edit/${item.kode_siswa}`}
                  className="btn btn-sm btn-warning me-2"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteSiswa(item.kode_siswa)}
                  className="btn btn-sm btn-danger"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
