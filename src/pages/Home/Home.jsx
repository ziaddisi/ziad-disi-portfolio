
import './Home.css';

function Home({ language }) {
  const isArabic = language === 'ar';

  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="hero-label">
          {isArabic
            ? 'أهلاً بك في موقعي الشخصي'
            : 'WELCOME TO MY PERSONAL WEBSITE'}
        </span>

        <h1>
          {isArabic ? 'مرحباً، أنا' : "Hi, I'm"}{' '}
          <span>Ziad Disi</span>
        </h1>

        <h2>
          {isArabic
            ? 'مطور Full Stack'
            : 'Full Stack Developer'}
        </h2>

        <p>
          {isArabic
            ? 'أقوم بتطوير مواقع وتطبيقات ويب حديثة ومتجاوبة، مع التركيز على تجربة المستخدم وجودة البرمجة.'
            : 'I build modern, responsive and user-friendly web applications using modern technologies.'}
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            {isArabic ? 'شاهد مشاريعي' : 'View My Projects'}
          </a>

          <a href="#contact" className="secondary-btn">
            {isArabic ? 'تواصل معي' : 'Contact Me'}
          </a>

        </div>

      </div>

      <div className="hero-decoration">
        <div className="hero-circle">
          ZD
        </div>
      </div>

    </section>
  );
}

export default Home;
