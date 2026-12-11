
import fotoProfil from './foto-profile.jpeg';

function Header() {
  const name = "Agril Sutama Ardhana";
  const tagline = "Mahasiswa Sistem Informasi";

  return (
    <header className="hero" id="home">

      <nav className="navbar">
        <a className="brand" href="#home">
          Profile Pribadi
        </a>

        <div className="nav-links">
          <a href="#about">Tentang</a>
          <a href="#projects">Proyek</a>
        </div>
      </nav>

      <div className="hero-content">

        <div className="profile-placeholder">
          <img src={fotoProfil} alt="Foto Profil" />
        </div>

        <p className="eyebrow">
          HALO, SELAMAT DATANG!
        </p>

        <h1>Aku {name}</h1>

        <p className="tagline">{tagline}</p>

        <a className="primary-link" href="#about">
          Kenali Saya
        </a>

      </div>
    </header>
  );
}

export default Header;
