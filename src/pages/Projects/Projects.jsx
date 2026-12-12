
import './Projects.css';

function Projects({ language }) {
  const isArabic = language === 'ar';

  const projects = [
    {
      id: 1,
      title: 'KAShop',
      category: 'E-Commerce',
      description: isArabic
        ? 'متجر إلكتروني مبني باستخدام React، يتضمن المنتجات والتصنيفات وسلة التسوق وصفحات المستخدم.'
        : 'An e-commerce application built with React, featuring products, categories, shopping cart and user profile pages.',
      technologies: ['React', 'JavaScript', 'MUI', 'React Query'],
      demo: 'https://kashop-ziad-disi.onrender.com/',
      github: null,
      icon: '🛒'
    },
    {
      id: 2,
      title: 'Ziad Disi Portfolio',
      category: 'Personal Website',
      description: isArabic
        ? 'موقعي الشخصي لعرض خبراتي ومهاراتي ومشاريعي البرمجية. يتم تطويره باستخدام React.'
        : 'My personal website showcasing my professional experience, technical skills and software projects.',
      technologies: ['React', 'JavaScript', 'CSS', 'Material UI'],
      demo: null,
      github: null,
      icon: '💻'
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="section-heading">

        <span>
          {isArabic ? 'أعمالي البرمجية' : 'MY RECENT WORK'}
        </span>

        <h2>
          {isArabic ? 'مشاريعي' : 'My Projects'}
        </h2>

        <div className="heading-line"></div>

        <p>
          {isArabic
            ? 'مجموعة من التطبيقات والمشاريع التي أعمل عليها.'
            : 'A selection of applications and projects I have worked on.'}
        </p>

      </div>

      <div className="projects-grid">

        {projects.map((project) => (

          <article className="project-card" key={project.id}>

            <div className="project-preview">
              <span>{project.icon}</span>
              <h3>{project.title}</h3>
              <small>{project.category}</small>
            </div>

            <div className="project-info">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-actions">

                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn demo-btn"
                  >
                    {isArabic ? 'معاينة المشروع ↗' : 'Live Demo ↗'}
                  </a>
                ) : (
                  <span className="project-btn disabled-btn">
                    {isArabic ? 'قريباً' : 'Coming Soon'}
                  </span>
                )}

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn github-btn"
                  >
                    GitHub ↗
                  </a>
                ) : (
                  <span className="project-btn disabled-btn">
                    GitHub
                  </span>
                )}

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;
