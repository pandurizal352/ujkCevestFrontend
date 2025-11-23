import { useEffect, useState } from "react";
import axios from "axios";
import { Modal } from "bootstrap/dist/js/bootstrap.bundle.min";
import { useNavigate } from "react-router-dom";

export default function Siswa(){
      const [siswas, setSiswas] = useState([]);
  const [loading, setLoading] = useState(true); // buatuh kejalasan atau butuh loading
  const [nama_siswa, setNama_Siswa] = useState("");
  const [tgl_siswa, setTgl_Siswa] = useState("");
  const [alamat_siswa, setAlamat_Siswa] = useState("");
  const [jurusan_siswa, setJurusan_Siswa] = useState("");
  const navigate = useNavigate();

const fecthData = () => {
    axios
      .get("http://localhost:3000/api/siswa")
      .then((response) => {
        setSiswas(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

    useEffect(() => {
    // alert ('hallo')
    fecthData();
  }, []);

    const handleDelete = (id) => {
    const confirmDelete = window.confirm("Apakah kamu yakin akan menghapus data ini?"); // ✅ konfirmasi dulu

  if (!confirmDelete) {
    return; // kalau user pilih "Cancel", hentikan proses
  }
    axios
      .delete(`http://localhost:3000/api/siswa/${id}`)
      .then((response) => {
        console.log(response.data);
        fecthData();
      })
      .catch((error) => {
        console.log("gagal menghapus data",error);
      })
      .finally(() => {
        
        setLoading(false);
      });
  };

 const handleEdit = (id) =>{
    navigate(`/edit-siswa/${id}`)
  
  }

   const handleSubmit = (e) => {
    // mencegah aksi dari default submit
    e.preventDefault();
    axios
      .post("http://localhost:3000/api/siswa", {
        nama_siswa: nama_siswa,
        alamat_siswa: alamat_siswa,
        tgl_siswa: tgl_siswa,
        
        jurusan_siswa: jurusan_siswa,
       
      })
      .then((response) => {
        setNama_Siswa("");
        setTgl_Siswa("");
        setAlamat_Siswa("");
        setJurusan_Siswa("");

        console.log(response);
        fecthData();
      })
      .catch((error) => {
        console.error("gagal menambahkan data", error);
      })
      .finally(() => {
        const modalEl = document.getElementById("exampleModal");
        const modalInstance = Modal.getOrCreateInstance(modalEl);
        modalInstance.hide();
        document.body.classList.remove("modal-open");
        const backdrops = document.querySelectorAll(".modal-backdrop");
        backdrops.forEach((bd) => bd.remove());
        setLoading(false);
      });
  };
  if (loading) {
    return (
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    );
  }

   return (
  <>
    {/* LOADING CENTER */}
    {loading && (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )}

    {!loading && (
      <div className="container mt-4">
        <div className="card shadow-lg border-0">
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <h3 className="mb-0"> Data Siswa</h3>

            <button
              type="button"
              className="btn btn-light fw-bold shadow-sm"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
            >
              + Tambah Data
            </button>
          </div>

          <div className="card-body">
            <table className="table table-hover">
              <thead className="table-primary">
                <tr>
                  <th>Nomer</th>
                  <th>Nama</th>
                  <th>Alamat</th>
                  <th>Tanggal Lahir</th>
                  <th>Jurusan</th>
                  <th style={{ width: "150px" }}>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {siswas.map((row, index) => (
                  <tr key={row.kode_siswa}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{row.nama_siswa}</td>
                    <td>{row.alamat_siswa}</td>
                    <td>{new Date(row.tgl_siswa).toLocaleDateString("id-ID")}</td> 
                    {/* menampilkan data sesuai format tanggal indonesia */}
                    <td>{row.jurusan_siswa}</td>

                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-warning btn-sm w-50"
                          onClick={() => handleEdit(row.kode_siswa)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm w-50"
                          onClick={() => handleDelete(row.kode_siswa)}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )}
    <div
  className="modal fade"
  id="exampleModal"
  tabIndex="-1"
  aria-hidden="true"
>
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header bg-success text-white">
        <h5 className="modal-title">Tambah Data Siswa</h5>
        <button className="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="modal-body">

          <div className="mb-3">
            <label className="form-label">Nama Siswa</label>
            <input
              type="text"
              className="form-control"
              value={nama_siswa}
              onChange={(e) => setNama_Siswa(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Tanggal Lahir</label>
            <input
              type="date"
              className="form-control"
              value={tgl_siswa}
              onChange={(e) => setTgl_Siswa(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Alamat</label>
            <textarea
              className="form-control"
              rows="2"
              value={alamat_siswa}
              onChange={(e) => setAlamat_Siswa(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Jurusan</label>
            <input
              type="text"
              className="form-control"
              value={jurusan_siswa}
              onChange={(e) => setJurusan_Siswa(e.target.value)}
              required
            />
          </div>

        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" data-bs-dismiss="modal">
            Batal
          </button>
          <button className="btn btn-primary" type="submit">
            Simpan
          </button>
        </div>
      </form>

    </div>
  </div>
</div>

  </>
);

}