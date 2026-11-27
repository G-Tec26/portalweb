import {
  ENROLLMENT_STATUS_META,
} from '../data/cetproData';
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconSparkles,
} from './Icons';

export function EnrollmentBannerSection({
  enrollmentConfig,
  openCourses,
  onOpenEnrollment,
  onSelectCourse,
}) {
  const isActive = enrollmentConfig.activas;

  return (
    <section id="inscripciones" className="section section--tinted">
      <div className="container">
        <div
          className={`enrollment-hero-card ${
            isActive ? 'enrollment-hero-card--open' : 'enrollment-hero-card--closed'
          }`}
        >
          <div className="enrollment-hero-card__main">
            <div className="enrollment-hero-card__badges">
              <span className={`pill ${isActive ? 'pill--open-solid' : 'pill--closed-solid'}`}>
                <span
                  className={`status-dot ${isActive ? 'status-dot--live' : 'status-dot--muted'}`}
                />
                {isActive ? 'INSCRIPCIONES ACTIVAS' : 'INSCRIPCIONES CERRADAS'}
              </span>
              <span className="enrollment-hero-card__period">{enrollmentConfig.periodo}</span>
            </div>

            <h2 className="enrollment-hero-card__title">
              {isActive
                ? '¿Buscas matricularte? Tenemos vacantes abiertas hoy'
                : 'Las inscripciones del periodo actual se encuentran cerradas'}
            </h2>

            <p className="enrollment-hero-card__desc">
              {isActive ? enrollmentConfig.mensajeActivo : enrollmentConfig.mensajeCerrado}
            </p>

            <div className="enrollment-dates">
              <div className="date-chip">
                <IconCalendar size={16} />
                <div>
                  <span className="date-chip__label">Inicio de matrículas</span>
                  <strong className="date-chip__value">{enrollmentConfig.fechaInicio}</strong>
                </div>
              </div>
              <div className="date-chip">
                <IconClock size={16} />
                <div>
                  <span className="date-chip__label">Cierre de inscripciones</span>
                  <strong className="date-chip__value">{enrollmentConfig.fechaCierre}</strong>
                </div>
              </div>
              <div className="date-chip">
                <IconSparkles size={16} />
                <div>
                  <span className="date-chip__label">Inicio de clases</span>
                  <strong className="date-chip__value">{enrollmentConfig.inicioClases}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="enrollment-hero-card__cta">
            <button
              type="button"
              className={`btn btn--lg ${isActive ? 'btn--accent' : 'btn--white'}`}
              onClick={() => onOpenEnrollment(null)}
            >
              <span>
                {isActive ? 'Iniciar pre-inscripción' : 'Anotarme en lista de espera'}
              </span>
              <IconArrowRight size={17} />
            </button>
            <span className="enrollment-hero-card__hint">
              {isActive
                ? 'Te toma menos de 2 minutos · Obtén tu código al instante'
                : 'Te avisaremos por WhatsApp y correo apenas abramos nuevas vacantes'}
            </span>
          </div>
        </div>

        <div className="enrollment-grid">
          <div className="panel-card">
            <div className="panel-card__header">
              <h3>¿Cómo inscribirte en el CETPRO?</h3>
              <p>Sigue estos tres pasos simples para asegurar tu vacante.</p>
            </div>
            <ol className="steps-list">
              {enrollmentConfig.pasos.map((paso) => (
                <li key={paso.numero} className="step-item">
                  <span className="step-item__num">{paso.numero}</span>
                  <div>
                    <h4 className="step-item__title">{paso.titulo}</h4>
                    <p className="step-item__desc">{paso.descripcion}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="requirements-box">
              <h4>Requisitos de matrícula</h4>
              <ul className="check-list">
                {enrollmentConfig.requisitos.map((req) => (
                  <li key={req}>
                    <span className="check-list__icon">
                      <IconCheck size={13} />
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-card__header">
              <h3>
                {isActive
                  ? `Cursos con inscripción abierta (${openCourses.length})`
                  : 'Próximos cursos en convocatoria'}
              </h3>
              <p>
                {isActive
                  ? 'Selecciona un módulo para revisar su temario o separar tu vacante directamente.'
                  : 'Cuando las inscripciones se reactiven podrás reservar tu vacante desde aquí.'}
              </p>
            </div>

            {isActive && openCourses.length > 0 ? (
              <div className="quick-courses-list">
                {openCourses.map((course) => {
                  const seatsLeft = Math.max(0, course.cuposTotales - course.cuposOcupados);
                  const meta = ENROLLMENT_STATUS_META[course.estadoInscripcion];
                  return (
                    <div key={course.id} className="quick-course-row">
                      <div className="quick-course-row__info">
                        <div className="quick-course-row__top">
                          <span className="quick-course-row__cat">{course.categoria}</span>
                          <span className={`pill pill--sm pill--${meta.tone}`}>
                            {meta.shortLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="quick-course-row__title"
                          onClick={() => onSelectCourse(course)}
                        >
                          {course.titulo}
                        </button>
                        <span className="quick-course-row__meta">
                          Turno: {course.turno} · {seatsLeft}{' '}
                          {seatsLeft === 1 ? 'vacante libre' : 'vacantes libres'}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => onOpenEnrollment(course.id)}
                        disabled={seatsLeft === 0}
                      >
                        {seatsLeft === 0 ? 'Sin cupo' : 'Inscribirme'}
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-inline">
                <p>
                  {isActive
                    ? 'Actualmente no hay módulos individuales con matrícula activa. Puedes activar cursos desde el panel Gestionar.'
                    : 'El periodo general de inscripciones está en pausa. Regístrate en la lista de espera para recibir prioridad en la próxima apertura.'}
                </p>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => onOpenEnrollment(null)}
                >
                  Dejar mis datos de contacto
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
