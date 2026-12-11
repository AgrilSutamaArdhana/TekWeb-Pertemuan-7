
function Projects() {

  // Array of Objects
  const projects = [
    {
      id: 1,
      title: "Website Profil Pribadi",
      description: "Website sederhana untuk menampilkan informasi dan profil diri.",
      category: "Web Development"
    },
    {
      id: 2,
      title: "Sistem Kasir Sederhana",
      description: "Rancangan sistem untuk membantu proses transaksi dan pencatatan barang.",
      category: "Sistem Informasi"
    },
    {
      id: 3,
      title: "Database Perpustakaan",
      description: "Perancangan database untuk mengelola data buku dan peminjaman.",
      category: "Database"
    }
  ];

  return (
    <section className="section projects-section" id="projects">

      <div className="section-heading">
        <p className="eyebrow">HASIL PEKERJAAN</p>
        <h2>Proyek Saya</h2>

        <p className="section-description">
          Beberapa contoh proyek dan tugas yang pernah saya kerjakan.
        </p>
      </div>

      <div className="project-grid">

        {/* Map dan Key */}
        {projects.map((project) => (
          <article className="project-card" key={project.id}>

            <span className="project-number">
              0{project.id}
            </span>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

          </article>
        ))}

      </div>
    </section>
  );
}

export default Projects;
