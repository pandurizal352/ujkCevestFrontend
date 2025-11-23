import {Link} from "react-router-dom"

export default function Navbar(){
    return(
        <nav className="navbar navbar-expand-lg bg-success">
  <div className="container-fluid">
    <a className="navbar-brand text-white" href="/">Data Siswa</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
     <div className="navbar-nav">
        <Link className="nav-link text-white" aria-current="page" to="/" >Beranda </Link>
        <Link className="nav-link text-white" to="/siswa">Siswa </Link>
        
        <Link className="nav-link disabled" aria-disabled="true" >Disabled </Link>
      </div>
    </div>
  </div>
</nav>
    )
}