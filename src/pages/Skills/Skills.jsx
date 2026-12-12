
import './Skills.css';

function Skills({ language }) {
  const isArabic = language === 'ar';

  const categories = [
    {
      title: isArabic ? 'تطوير الواجهات الأمامية' : 'Frontend Development',
      icon: '🎨',
      skills: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React.js',
        'Material UI',
        'Responsive Design'
      ]
    },
    {
      title: isArabic ? 'تطوير الواجهات الخلفية' : 'Backend Development',
      icon: '⚙️',
      skills: [
        'Node.js',
        'Express.js',
        'REST API',
        'MongoDB'
      ]
    },
    {
      title: isArabic ? 'الأدوات والتقنيات' : 'Tools & Technologies',
      icon: '🛠️',
      skills: [
        'Git',
        'GitHub',
        'VS Code',
        'Vite',
        'npm'
      ]
    },
    {
      title: isArabic ? 'تقنية المعلومات' : 'IT & Professional Skills',
      icon: '💻',
      skills: [
        'IT Support',
        'Troubleshooting',
        'Microsoft Office',
        'Customer Relations',
        'Sales'
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">
        <span>
          {isArabic ? 'مهاراتي وقدراتي' : 'MY TECHNICAL EXPERTISE'}
        </span>

        <h2>
          {isArabic ? 'مهاراتي' : 'My Skills'}
        </h2>

        <div className="heading-line"></div>

        <p>
          {isArabic
            ? 'التقنيات والأدوات التي أستخدمها في تطوير الويب والعمل التقني.'
            : 'Technologies and tools I work with in web development and IT.'}
        </p>
      </div>

      <div className="skills-grid">

        {categories.map((category) => (
          <div className="skill-card" key={category.title}>

            <div className="skill-card-header">
              <span className="skill-icon">
                {category.icon}
              </span>

              <h3>{category.title}</h3>
            </div>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;
