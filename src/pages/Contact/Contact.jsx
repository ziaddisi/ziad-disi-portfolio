
import './Contact.css';

function Contact({ language }) {
  const isArabic = language === 'ar';

  const content = {
    en: {
      label: 'GET IN TOUCH',
      title: "Let's Work Together",
      description:
        "Have a project in mind, a job opportunity, or just want to connect? Feel free to send me a message.",
      name: 'Your Name',
      email: 'Your Email',
      subject: 'Subject',
      message: 'Your Message',
      button: 'Send Message',
      note: 'The contact form is currently a visual interface. Message delivery will be connected later.',
    },
    ar: {
      label: 'تواصل معي',
      title: 'خلينا نشتغل مع بعض',
      description:
        'عندك مشروع، فرصة عمل، أو حابب تتواصل معي؟ يسعدني أسمع منك.',
      name: 'اسمك',
      email: 'بريدك الإلكتروني',
      subject: 'الموضوع',
      message: 'اكتب رسالتك',
      button: 'إرسال الرسالة',
      note: 'نموذج التواصل حالياً واجهة فقط، وسنربطه بخدمة إرسال الرسائل لاحقاً.',
    },
  };

  const t = isArabic ? content.ar : content.en;

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      isArabic
        ? 'سيتم تفعيل إرسال الرسائل في المرحلة القادمة.'
        : 'Message delivery will be enabled in a later step.'
    );
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-label">{t.label}</span>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="contact-name">{t.name}</label>
              <input
                type="text"
                id="contact-name"
                placeholder={t.name}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">{t.email}</label>
              <input
                type="email"
                id="contact-email"
                placeholder={t.email}
                required
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">{t.subject}</label>
            <input
              type="text"
              id="contact-subject"
              placeholder={t.subject}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">{t.message}</label>
            <textarea
              id="contact-message"
              rows="6"
              placeholder={t.message}
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            {t.button}
          </button>

          <p className="contact-note">{t.note}</p>
        </form>

      </div>
    </section>
  );
}

export default Contact;
