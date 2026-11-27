import {
  IconArrowRight,
  IconAward,
  IconBook,
  IconCalendar,
  IconUsers,
} from './Icons';

export function HeroSection({
  institution,
  enrollmentConfig,
  stats,
  onOpenEnrollment,
}) {
  const occupancyPct =
    stats.totalSeats > 0
      ? Math.min(100, Math.round((stats.occupiedSeats / stats.totalSeats) * 100))
      : 0;

  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <IconAward size={15} />
            <span>{institution.resolucion}</span>
          </div>

          <h1 className="hero__title">
            Formación técnica práctica que impulsa tu{' '}
            <span className="hero__title-accent">carrera y emprendimiento</span>
          </h1>

          <p className="hero__subtitle">{institution.lema}</p>

          <div className="hero__cta-row">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onOpenEnrollment(null)}
            >
              <span>
                {enrollmentConfig.activas
                  ? 'Pre-inscribirme ahora'
                  : 'Registrarme para el próximo periodo'}
              </span>
              <IconArrowRight size={17} />
            </button>

            <a href="#cursos" className="btn btn--outline btn--lg">
              Explorar cursos
            </a>
          </div>

          <div className="hero__metrics" aria-label="Indicadores del CETPRO">
            <div className="metric-item">
              <span className="metric-item__value">{stats.openCoursesCount}</span>
              <span className="metric-item__label">Cursos con matrícula abierta</span>
            </div>
            <div className="metric-item">
              <span className="metric-item__value">{stats.availableSeats}</span>
              <span className="metric-item__label">Vacantes disponibles hoy</span>
            </div>
            <div className="metric-item">
              <span className="metric-item__value">{stats.upcomingActivitiesCount}</span>
              <span className="metric-item__label">Actividades próximas</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero-media">
            <img
              src="/images/hero-cetpro.jpg"
              alt="Estudiantes en talleres prácticos del CETPRO"
              className="hero-media__img"
            />
            <div className="hero-media__overlay" />

            <div className="hero-status-card">
              <div className="hero-status-card__top">
                <span
                  className={`pill ${
                    enrollmentConfig.activas ? 'pill--open' : 'pill--closed'
                  }`}
                >
                  <span
                    className={`status-dot ${
                      enrollmentConfig.activas ? 'status-dot--live' : 'status-dot--muted'
                    }`}
                  />
                  {enrollmentConfig.activas
                    ? 'Inscripciones Activas'
                    : 'Inscripciones Cerradas'}
                </span>
                <span className="hero-status-card__period">{enrollmentConfig.periodo}</span>
              </div>

              <div className="hero-status-card__details">
                <div className="hero-status-card__row">
                  <IconCalendar size={15} />
                  <span>
                    {enrollmentConfig.activas
                      ? `Cierre de matrícula: ${enrollmentConfig.fechaCierre}`
                      : `Inicio de clases: ${enrollmentConfig.inicioClases}`}
                  </span>
                </div>
                <div className="hero-status-card__row">
                  <IconBook size={15} />
                  <span>
                    {stats.totalCourses} programas técnicos · Certificación oficial
                  </span>
                </div>
                <div className="hero-status-card__row">
                  <IconUsers size={15} />
                  <span>
                    {stats.availableSeats} vacantes libres ({occupancyPct}% cubierto)
                  </span>
                </div>
              </div>

              <div className="progress-bar" aria-label="Porcentaje de vacantes cubiertas">
                <div
                  className="progress-bar__fill"
                  style={{ width: `${occupancyPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
