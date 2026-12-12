
import './Education.css';

function Education({ language }) {
  const isArabic = language === 'ar';

  const education = [
    {
      degree: isArabic
        ? 'بكالوريوس إدارة الأعمال'
        : 'Bachelor of Business Management',
      institution: 'Al-Quds Open University',
      location: isArabic ? 'رام الله، فلسطين' : 'Ramallah, Palestine',
      year: '2021'
    },
    {
      degree: isArabic
        ? 'دراسة تكنولوجيا المعلومات'
        : 'Information Technology Studies',
      institution: 'Hisham Hijjawi College',
      location: isArabic ? 'نابلس، فلسطين' : 'Nablus, Palestine',
      year: '2010'
    }
  ];

  return (
    <section className="education-section" id="education">

      <div className="section-heading">
        <span>
          {isArabic ? 'مسيرتي التعليمية' : 'ACADEMIC BACKGROUND'}
        </span>

        <h2>
          {isArabic ? 'التعليم والمؤهلات' : 'Education'}
        </h2>

        <div className="heading-line"></div>
      </div>

      <div className="education-grid">

        {education.map((item) => (
          <article className="education-card" key={item.institution}>

            <span className="education-icon">🎓</span>

            <span className="education-year">
              {item.year}
            </span>

            <h3>{item.degree}</h3>

            <h4>{item.institution}</h4>

            <p>{item.location}</p>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Education;
