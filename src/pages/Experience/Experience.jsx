
import './Experience.css';

function Experience({ language }) {
  const isArabic = language === 'ar';

  const jobs = [
    {
      company: 'TDC Insurance Brokers',
      position: isArabic
        ? 'الدعم التقني والمبيعات والعمليات الإدارية'
        : 'IT Support, Sales & Administrative Operations',
      period: '2015 - Present',
      description: isArabic
        ? 'المساعدة في معاملات التأمين، خدمة العملاء، الدعم التقني، إدخال البيانات، متابعة الأوراق والعمليات المكتبية والمبيعات.'
        : 'Assisting with insurance transactions, customer relations, IT support, data entry, paperwork follow-up, office operations and sales.'
    },
    {
      company: 'BIT',
      position: isArabic
        ? 'مطور SharePoint'
        : 'SharePoint Developer',
      period: '2010 - 2014',
      description: isArabic
        ? 'العمل في مجال تطوير SharePoint ضمن بيئة تقنية المعلومات.'
        : 'Worked in SharePoint development within an IT environment.'
    }
  ];

  return (
    <section className="experience-section" id="experience">

      <div className="section-heading">
        <span>
          {isArabic ? 'مسيرتي المهنية' : 'MY CAREER JOURNEY'}
        </span>

        <h2>
          {isArabic ? 'الخبرات المهنية' : 'Work Experience'}
        </h2>

        <div className="heading-line"></div>
      </div>

      <div className="experience-timeline">

        {jobs.map((job, index) => (
          <article className="experience-item" key={job.company}>

            <div className="timeline-marker"></div>

            <div className="experience-card">

              <span className="experience-period">
                {job.period}
              </span>

              <h3>{job.position}</h3>

              <h4>{job.company}</h4>

              <p>{job.description}</p>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Experience;
