
import './Footer.css';

function Footer({ language }) {
  const isArabic = language === 'ar';

  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          Ziad<span>.</span>
        </a>

        <p>
          {isArabic
            ? 'مطور واجهات ويب وأسعى دائماً لتطوير مهاراتي وبناء حلول رقمية مفيدة.'
            : 'Web developer focused on building useful digital experiences and continuously improving my skills.'}
        </p>

        <div className="footer-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Ziad Disi.{' '}
          {isArabic ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
