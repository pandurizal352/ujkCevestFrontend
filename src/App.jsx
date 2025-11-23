import React from "react"
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Beranda from "./components/pages/Beranda";
import Siswa from "./components/Pages/siswa";
import EditPeserta from "./components/Pages/EditSiswa";
import Navbar from "./components/navbar";

export default function App(){
  return (
    <React.StrictMode>
      <BrowserRouter>
        <div>
          <Navbar/>
          <Routes>
            <Route path="/" element={<Beranda/>}/>
            <Route path="/siswa" element={<Siswa/>}/>
              <Route path="/edit-siswa/:id" element={<EditPeserta/>}/> 

          </Routes>
        </div>
      </BrowserRouter>
    </React.StrictMode>
  )
}