import {
  IconAward,
  IconBook,
  IconClock,
  IconGraduation,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSliders,
  IconUsers,
} from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export function FooterSection({ institution, onOpenEnrollment, onOpenCms }) {
  const pillars = [
    {
      icon: IconAward,
      title: 'Certificación oficial',
      desc: 'Módulos técnico-productivos y certificados con valor oficial registrados ante la UGEL / MINEDU.',
    },
    {
      icon: IconBook,
      title: '80% práctica en taller',
      desc: 'Aprendizaje basado en proyectos reales con equipos, laboratorios y máquinas actualizadas.',
    },
    {
      icon: IconClock,
      title: 'Turnos flexibles',
      desc: 'Horarios en mañana, tarde y noche pensados para jóvenes, trabajadores y emprendedores.',
    },
    {
      icon: IconUsers,
      title: 'Vinculación laboral',
      desc: 'Ferias productivas, pasantías y orientación para insertarte en empresas o lanzar tu negocio.',
    },
  ];

  return (
    <>
      <section className="section section--tinted">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Propuesta educativa</span>
            <h2 className="section-title">¿Por qué estudiar en nuestro CETPRO?</h2>
            <p className="section-subtitle">
              Combinamos formación técnica accesible, docentes con experiencia en industria y actividades que conectan a nuestros estudiantes con oportunidades reales.
            </p>
          </div>

          <div className="pillars-grid">
            {pillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon">
                    <IconComp size={22} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contacto" className="section">
        <div className="container">
          <div className="contact-banner">
            <div className="contact-banner__info">
              <span className="section-eyebrow section-eyebrow--light">
                Atención e informes
              </span>
              <h2>¿Tienes consultas sobre nuestros cursos o actividades?</h2>
              <p>
                Visítanos en secretaría académica o escríbenos directamente para orientarte sobre horarios, vacantes y certificaciones.
              </p>

              <div className="contact-list">
                <div className="contact-item">
                  <IconMapPin size={18} />
                  <div>
                    <span>Dirección</span>
                    <strong>
                      {institution.direccion} — {institution.ciudad}
                    </strong>
                  </div>
                </div>
                <div className="contact-item">
                  <IconPhone size={18} />
                  <div>
                    <span>Teléfono y WhatsApp</span>
                    <strong>
                      {institution.telefono} · {institution.whatsapp}
                    </strong>
                  </div>
                </div>
                <div className="contact-item">
                  <IconMail size={18} />
                  <div>
                    <span>Correo institucional</span>
                    <strong>{institution.correo}</strong>
                  </div>
                </div>
                <div className="contact-item">
                  <IconClock size={18} />
                  <div>
                    <span>Horario de atención</span>
                    <strong>{institution.horarioAtencion}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-banner__card">
              <h3>Asegura tu formación técnica este periodo</h3>
              <p>
                Registra tu pre-inscripción en línea o solicita información personalizada sobre nuestras especialidades.
              </p>
              <button
                type="button"
                className="btn btn--accent btn--lg btn--full"
                onClick={() => onOpenEnrollment(null)}
              >
                Abrir formulario de inscripción
              </button>
              <button
                type="button"
                className="btn btn--outline-light btn--full"
                onClick={onOpenCms}
              >
                <IconSliders size={16} />
                Administrar cursos y actividades (Demo)
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__brand">
            <span className="brand__emblem brand__emblem--sm" aria-hidden="true">
              <IconGraduation size={18} />
            </span>
            <div>
              <strong>{institution.nombre}</strong>
              <p>{institution.resolucion}</p>
            </div>
          </div>

          <div className="site-footer__links">
            <a href="#inicio">Inicio</a>
            <a href="#inscripciones">Inscripciones</a>
            <a href="#cursos">Cursos</a>
            <a href="#actividades">Actividades</a>
            <button type="button" className="link-btn" onClick={onOpenCms}>
              Panel CMS
            </button>
          </div>

          <p className="site-footer__copy">
            © {CURRENT_YEAR} {institution.nombre}. Portal institucional CETPRO.
          </p>
        </div>
      </footer>
    </>
  );
}
