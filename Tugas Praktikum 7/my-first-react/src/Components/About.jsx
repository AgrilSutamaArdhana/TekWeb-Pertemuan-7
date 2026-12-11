
function About() {
  const bio = "Saya adalah mahasiswa Sistem Informasi yang tertarik dengan teknologi, pengembangan website, dan pengolahan data. Saya senang mempelajari hal baru serta mencoba menerapkannya melalui tugas dan proyek perkuliahan.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MySQL"
  ];

  const availability = true;

  return (
    <section className="section about-section" id="about">

      <div className="section-heading">
        <p className="eyebrow">Agril Sutama Ardhana</p>
        <h2>Tentang Saya</h2>
      </div>

      <div className="about-card">
        <p className="bio">{bio}</p>

        {/* Conditional Rendering */}
        <p className={availability ? "status available" : "status unavailable"}>
          {availability
            ? "● Terbuka untuk belajar dan berkolaborasi"
            : "● Belum tersedia"}
        </p>

        <h3>Keahlian</h3>

        {/* List Rendering menggunakan map() */}
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill" key={skill}>
              {skill}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
