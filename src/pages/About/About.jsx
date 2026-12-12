
import './About.css';

function About({ language }) {
  const isArabic = language === 'ar';

  return (
    <section className="about-section" id="about">

      <div className="section-heading">
        <span>
          {isArabic ? 'تعرف عليّ' : 'GET TO KNOW ME'}
        </span>

        <h2>
          {isArabic ? 'من أنا؟' : 'About Me'}
        </h2>

        <div className="heading-line"></div>
      </div>

      <div className="about-container">

        <div className="about-profile">
          <div className="profile-placeholder">
            ZD
          </div>

          <h3>Ziad Disi</h3>

          <p>
            {isArabic
              ? 'مطور مواقع وتقنيات المعلومات'
              : 'Web Developer & IT Specialist'}
          </p>
        </div>

        <div className="about-content">

          <h3>
            {isArabic
              ? 'مرحباً، أنا زياد الديسي'
              : "Hello, I'm Ziad Disi"}
          </h3>

          <p>
            {isArabic
              ? 'أمتلك خلفية في تكنولوجيا المعلومات وتطوير الويب وإدارة الأعمال. لدي خبرة عملية في الدعم الفني، التعامل مع العملاء، المبيعات والعمليات الإدارية.'
              : 'I have a background in Information Technology, Web Development and Business Management. My professional experience includes IT support, customer relations, sales and administrative operations.'}
          </p>

          <p>
            {isArabic
              ? 'أهتم بتطوير تطبيقات ويب حديثة باستخدام React وJavaScript، وأعمل باستمرار على توسيع مهاراتي في تطوير الواجهات الخلفية للوصول إلى مستوى Full Stack.'
              : 'I focus on building modern web applications using React and JavaScript, while continuously expanding my backend development skills towards becoming a Full Stack Developer.'}
          </p>

          <div className="about-details">

            <div>
              <strong>{isArabic ? 'التخصص' : 'Specialization'}</strong>
              <span>{isArabic ? 'تطوير الويب' : 'Web Development'}</span>
            </div>

            <div>
              <strong>{isArabic ? 'المؤهل' : 'Education'}</strong>
              <span>{isArabic ? 'بكالوريوس إدارة أعمال' : 'B.A. Business Management'}</span>
            </div>

            <div>
              <strong>{isArabic ? 'الخبرة' : 'Experience'}</strong>
              <span>{isArabic ? 'تقنية المعلومات والمبيعات' : 'IT & Sales'}</span>
            </div>

            <div>
              <strong>{isArabic ? 'اللغة' : 'Language'}</strong>
              <span>{isArabic ? 'العربية والإنجليزية' : 'Arabic & English'}</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
