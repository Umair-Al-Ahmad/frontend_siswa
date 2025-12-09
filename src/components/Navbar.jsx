import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div className="container">
        <Link to="/" className="navbar-brand">Data Siswa</Link>

        <div>
          <Link to="/" className="btn btn-light me-2">Home</Link>
          <Link to="/add" className="btn btn-warning">Tambah Siswa</Link>
        </div>
      </div> 
    </nav>
  );
}
