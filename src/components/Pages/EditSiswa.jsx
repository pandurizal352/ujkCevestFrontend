import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSiswa() {
  const { id } = useParams();
//   const { kode_siswa } = useParams();

  const navigate = useNavigate();

     const [siswas, setSiswas] = useState([]);
  const [loading, setLoading] = useState(true); // buatuh kejalasan atau butuh loading
  const [nama_siswa, setNama_Siswa] = useState("");
  const [tgl_siswa, setTgl_Siswa] = useState("");
  const [alamat_siswa, setAlamat_Siswa] = useState("");
  const [jurusan_siswa, setJurusan_Siswa] = useState("");
  
  const fecthDataByid = () => {
     axios
      .get(`http://localhost:3000/api/siswa/${id}`)
      .then((response) => {
    
      const myData = response.data;

       
        
        setNama_Siswa(myData['nama_siswa']);
        // setTgl_Siswa(myData['tgl_siswa']);
        setAlamat_Siswa(myData['alamat_siswa']);
        setJurusan_Siswa(myData['jurusan_siswa']);
        if (myData.tgl_siswa) {
        setTgl_Siswa(myData.tgl_siswa.substring(0, 10)); //substring itu timestimp nya di potong
      }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  

  useEffect(() => {
  fecthDataByid();
}, []);

  const handleUpdate = (e) => {
  e.preventDefault();

  axios.put(`http://localhost:3000/api/siswa/${id}`, {
      nama_siswa,
      alamat_siswa,
      tgl_siswa,
      jurusan_siswa,
  })
  .then(() => {
    // const message = response.data.message;

    alert("data berhasil di update");

    setTimeout(() => {
      navigate("/siswa");
    }, 200);
  })
  .catch((error) => {
    console.log(error);
    alert("Gagal update data");
  })
  .finally(() => {
    setLoading(false);
  });
};


  return (
    <div className="container">
      <div className="card mt-3 p-3">
        <h3>Edit Peserta</h3>

        <form onSubmit={handleUpdate}>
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


          <button className="btn btn-primary col-12">Simpan</button>
        </form>
      </div>
    </div>
  );
}
