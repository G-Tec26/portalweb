import { useMemo, useState } from 'react';
import {
  ACTIVITY_CATEGORIES,
  ACTIVITY_STATUS_META,
} from '../data/cetproData';
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMapPin,
  IconUsers,
} from './Icons';

export function ActivitiesSection({
  activities,
  rsvpIds,
  onToggleRsvp,
  onSelectActivity,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedStatus, setSelectedStatus] = useState('todos');

  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      if (selectedCategory !== 'Todas' && act.categoria !== selectedCategory) {
        return false;
      }
      if (selectedStatus !== 'todos' && act.estado !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [activities, selectedCategory, selectedStatus]);

  const featuredActivity =
    filteredActivities.find((a) => a.destacada) || filteredActivities[0] || null;
  const remainingActivities = featuredActivity
    ? filteredActivities.filter((a) => a.id !== featuredActivity.id)
    : [];

  return (
    <section id="actividades" className="section section--alt">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Vida institucional</span>
            <h2 className="section-title">Actividades y Eventos del CETPRO</h2>
            <p className="section-subtitle">
              Conoce nuestras ferias técnico-productivas, talleres abiertos, campañas de proyección social y ceremonias de certificación.
            </p>
          </div>

          <div className="section-header__aside">
            <label className="select-field">
              <span className="sr-only">Filtrar actividades por estado</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                aria-label="Filtrar actividades por estado"
              >
                <option value="todos">Todos los estados</option>
                <option value="en_curso">En curso ahora</option>
                <option value="proxima">Próximas</option>
                <option value="realizada">Realizadas</option>
              </select>
            </label>
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Categorías de actividades">
          {ACTIVITY_CATEGORIES.map((category) => (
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

        {filteredActivities.length === 0 ? (
          <div className="empty-state">
            <h3>No hay actividades registradas en esta categoría</h3>
            <p>
              Cambia el filtro de categoría o estado para explorar el resto del calendario institucional.
            </p>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                setSelectedCategory('Todas');
                setSelectedStatus('todos');
              }}
            >
              Ver todas las actividades
            </button>
          </div>
        ) : (
          <>
            {featuredActivity && (
              <article className="featured-activity">
                <div className="featured-activity__media">
                  <img
                    src={featuredActivity.imagen}
                    alt={featuredActivity.titulo}
                    className="featured-activity__img"
                  />
                  <span className="featured-activity__badge">Actividad destacada</span>
                </div>

                <div className="featured-activity__content">
                  <div className="featured-activity__top">
                    <span className="meta-tag meta-tag--accent">
                      {featuredActivity.categoria}
                    </span>
                    <span
                      className={`pill pill--sm pill--activity-${
                        ACTIVITY_STATUS_META[featuredActivity.estado]?.tone || 'upcoming'
                      }`}
                    >
                      {featuredActivity.estado === 'en_curso' && (
                        <span className="status-dot status-dot--live" aria-hidden="true" />
                      )}
                      {ACTIVITY_STATUS_META[featuredActivity.estado]?.label}
                    </span>
                  </div>

                  <h3 className="featured-activity__title">{featuredActivity.titulo}</h3>
                  <p className="featured-activity__desc">{featuredActivity.resumen}</p>

                  <div className="activity-meta-grid">
                    <div className="spec-row">
                      <IconCalendar size={16} />
                      <span>{featuredActivity.fecha}</span>
                    </div>
                    <div className="spec-row">
                      <IconClock size={16} />
                      <span>{featuredActivity.hora}</span>
                    </div>
                    <div className="spec-row">
                      <IconMapPin size={16} />
                      <span>{featuredActivity.lugar}</span>
                    </div>
                    <div className="spec-row">
                      <IconUsers size={16} />
                      <span>{featuredActivity.publico}</span>
                    </div>
                  </div>

                  <div className="featured-activity__actions">
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={() => onSelectActivity(featuredActivity)}
                    >
                      <span>Ver programa completo</span>
                      <IconArrowRight size={15} />
                    </button>

                    {featuredActivity.estado !== 'realizada' && (
                      <button
                        type="button"
                        className={`btn ${
                          rsvpIds.includes(featuredActivity.id)
                            ? 'btn--success-soft'
                            : 'btn--outline'
                        }`}
                        onClick={() => onToggleRsvp(featuredActivity.id)}
                      >
                        {rsvpIds.includes(featuredActivity.id) ? (
                          <>
                            <IconCheck size={15} />
                            <span>Asistencia confirmada</span>
                          </>
                        ) : (
                          <span>Confirmar asistencia</span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )}

            {remainingActivities.length > 0 && (
              <div className="activities-grid">
                {remainingActivities.map((activity) => {
                  const statusMeta = ACTIVITY_STATUS_META[activity.estado];
                  const isGoing = rsvpIds.includes(activity.id);

                  return (
                    <article key={activity.id} className="activity-card">
                      <div className="activity-card__media">
                        <img
                          src={activity.imagen}
                          alt={activity.titulo}
                          className="activity-card__img"
                          loading="lazy"
                        />
                        <span className="activity-card__date">{activity.fecha}</span>
                        <span
                          className={`pill pill--sm pill--activity-${statusMeta.tone} activity-card__status`}
                        >
                          {activity.estado === 'en_curso' && (
                            <span className="status-dot status-dot--live" aria-hidden="true" />
                          )}
                          {statusMeta.label}
                        </span>
                      </div>

                      <div className="activity-card__body">
                        <span className="activity-card__cat">{activity.categoria}</span>
                        <h3 className="activity-card__title">{activity.titulo}</h3>
                        <p className="activity-card__desc">{activity.resumen}</p>

                        <div className="activity-card__meta">
                          <div className="spec-row">
                            <IconClock size={14} />
                            <span>{activity.hora}</span>
                          </div>
                          <div className="spec-row">
                            <IconMapPin size={14} />
                            <span>{activity.lugar}</span>
                          </div>
                        </div>

                        <div className="activity-card__actions">
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={() => onSelectActivity(activity)}
                          >
                            Ver detalles
                          </button>

                          {activity.estado !== 'realizada' && (
                            <button
                              type="button"
                              className={`btn btn--sm ${
                                isGoing ? 'btn--success-soft' : 'btn--ghost'
                              }`}
                              onClick={() => onToggleRsvp(activity.id)}
                            >
                              {isGoing ? (
                                <>
                                  <IconCheck size={14} />
                                  <span>Asistiré</span>
                                </>
                              ) : (
                                <span>Me interesa</span>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
