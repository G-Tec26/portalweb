import { useMemo, useState } from 'react';
import {
  COURSE_CATEGORIES,
  ENROLLMENT_STATUS_META,
} from '../data/cetproData';
import {
  IconArrowRight,
  IconAward,
  IconClock,
  IconSearch,
  IconUsers,
} from './Icons';

export function CoursesSection({
  courses,
  globalEnrollmentActive,
  onSelectCourse,
  onOpenEnrollment,
}) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedShift, setSelectedShift] = useState('Todos');
  const [onlyOpen, setOnlyOpen] = useState(false);

  const shifts = ['Todos', 'Mañana', 'Tarde', 'Noche'];

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses.filter((course) => {
      const effectiveStatus = globalEnrollmentActive
        ? course.estadoInscripcion
        : course.estadoInscripcion === 'proximamente'
          ? 'proximamente'
          : 'cerrada';
      const isEnrolling = ENROLLMENT_STATUS_META[effectiveStatus]?.canEnroll;

      if (onlyOpen && !isEnrolling) return false;
      if (selectedCategory !== 'Todos' && course.categoria !== selectedCategory) {
        return false;
      }
      if (
        selectedShift !== 'Todos' &&
        !course.turno.toLowerCase().includes(selectedShift.toLowerCase())
      ) {
        return false;
      }
      if (query) {
        const haystack = [
          course.titulo,
          course.categoria,
          course.nivel,
          course.docente,
          course.resumen,
          ...(course.temario || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [courses, globalEnrollmentActive, onlyOpen, search, selectedCategory, selectedShift]);

  const activeCount = useMemo(() => {
    if (!globalEnrollmentActive) return 0;
    return courses.filter(
      (c) => ENROLLMENT_STATUS_META[c.estadoInscripcion]?.canEnroll
    ).length;
  }, [courses, globalEnrollmentActive]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('Todos');
    setSelectedShift('Todos');
    setOnlyOpen(false);
  };

  return (
    <section id="cursos" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Oferta formativa CETPRO</span>
            <h2 className="section-title">Cursos y Módulos Ocupacionales</h2>
            <p className="section-subtitle">
              Programas técnicos orientados a la empleabilidad y al emprendimiento con certificación oficial y práctica en talleres equipados.
            </p>
          </div>
          <div className="section-header__aside">
            <span className="count-badge">
              {filteredCourses.length} de {courses.length}{' '}
              {courses.length === 1 ? 'programa' : 'programas'}
            </span>
          </div>
        </div>

        <div className="filter-bar">
          <div className="search-field">
            <IconSearch size={17} className="search-field__icon" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar curso, especialidad o tema (ej. Excel, Redes, Pastelería)..."
              aria-label="Buscar cursos del CETPRO"
            />
          </div>

          <div className="filter-bar__controls">
            <label className="select-field">
              <span className="sr-only">Filtrar por turno</span>
              <select
                value={selectedShift}
                onChange={(e) => setSelectedShift(e.target.value)}
                aria-label="Filtrar cursos por turno"
              >
                {shifts.map((shift) => (
                  <option key={shift} value={shift}>
                    {shift === 'Todos' ? 'Todos los turnos' : `Turno ${shift}`}
                  </option>
                ))}
              </select>
            </label>

            <label className="toggle-chip">
              <input
                type="checkbox"
                checked={onlyOpen}
                onChange={(e) => setOnlyOpen(e.target.checked)}
              />
              <span className="toggle-chip__track" aria-hidden="true">
                <span className="toggle-chip__thumb" />
              </span>
              <span>Solo inscripciones activas ({activeCount})</span>
            </label>
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Categorías de cursos">
          {COURSE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-pill ${
                selectedCategory === category ? 'filter-pill--active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <h3>No encontramos cursos con esos filtros</h3>
            <p>
              Prueba limpiando la búsqueda o desactivando el filtro de inscripciones activas para ver toda nuestra oferta formativa.
            </p>
            <button type="button" className="btn btn--outline" onClick={resetFilters}>
              Mostrar todos los cursos
            </button>
          </div>
        ) : (
          <div className="courses-grid">
            {filteredCourses.map((course) => {
              const effectiveStatusKey = globalEnrollmentActive
                ? course.estadoInscripcion
                : course.estadoInscripcion === 'proximamente'
                  ? 'proximamente'
                  : 'cerrada';
              const statusMeta = ENROLLMENT_STATUS_META[effectiveStatusKey];
              const seatsLeft = Math.max(0, course.cuposTotales - course.cuposOcupados);
              const occupancy =
                course.cuposTotales > 0
                  ? Math.min(100, Math.round((course.cuposOcupados / course.cuposTotales) * 100))
                  : 0;
              const canEnrollNow = statusMeta.canEnroll && seatsLeft > 0;

              return (
                <article key={course.id} className="course-card">
                  <div className="course-card__media">
                    <img
                      src={course.imagen}
                      alt={course.titulo}
                      className="course-card__img"
                      loading="lazy"
                    />
                    <span className="course-card__category">{course.categoria}</span>
                    <span className={`pill pill--sm pill--${statusMeta.tone} course-card__status`}>
                      {statusMeta.canEnroll && (
                        <span className="status-dot status-dot--live" aria-hidden="true" />
                      )}
                      {seatsLeft === 0 && statusMeta.canEnroll
                        ? 'Vacantes agotadas'
                        : statusMeta.label}
                    </span>
                  </div>

                  <div className="course-card__body">
                    <div className="course-card__tags">
                      <span className="meta-tag">{course.nivel}</span>
                      <span className="meta-tag">{course.modalidad}</span>
                    </div>

                    <h3 className="course-card__title">{course.titulo}</h3>
                    <p className="course-card__desc">{course.resumen}</p>

                    <div className="course-card__specs">
                      <div className="spec-row">
                        <IconClock size={15} />
                        <span>
                          {course.duracion} · Turno {course.turno}
                        </span>
                      </div>
                      <div className="spec-row">
                        <IconAward size={15} />
                        <span>{course.certificacion}</span>
                      </div>
                    </div>

                    <div className="seats-meter">
                      <div className="seats-meter__header">
                        <span className="seats-meter__label">
                          <IconUsers size={14} />
                          {statusMeta.canEnroll
                            ? `${seatsLeft} vacantes libres`
                            : statusMeta.shortLabel}
                        </span>
                        <span className="seats-meter__count">
                          {course.cuposOcupados}/{course.cuposTotales}
                        </span>
                      </div>
                      <div className="progress-bar progress-bar--sm">
                        <div
                          className={`progress-bar__fill progress-bar__fill--${statusMeta.tone}`}
                          style={{ width: `${occupancy}%` }}
                        />
                      </div>
                    </div>

                    <div className="course-card__actions">
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => onSelectCourse(course)}
                      >
                        Ver temario
                      </button>

                      <button
                        type="button"
                        className={`btn btn--sm ${
                          canEnrollNow ? 'btn--primary' : 'btn--subtle'
                        }`}
                        onClick={() =>
                          canEnrollNow
                            ? onOpenEnrollment(course.id)
                            : onSelectCourse(course)
                        }
                      >
                        <span>{canEnrollNow ? 'Pre-inscribirme' : 'Ver detalle'}</span>
                        <IconArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
