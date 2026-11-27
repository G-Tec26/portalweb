import { useEffect, useState } from 'react';
import {
  ACTIVITY_CATEGORIES,
  COURSE_CATEGORIES,
  ENROLLMENT_STATUS_META,
} from '../data/cetproData';
import { IconPlus, IconX } from './Icons';

export function CmsAdminModal({
  isOpen,
  onClose,
  institution,
  onUpdateInstitution,
  enrollmentConfig,
  onUpdateEnrollmentConfig,
  courses,
  onChangeCourseStatus,
  onAddCourse,
  activities,
  onAddActivity,
  submissions,
  onResetDemo,
}) {
  const [activeTab, setActiveTab] = useState('inscripciones');

  const [newCourse, setNewCourse] = useState({
    titulo: '',
    categoria: 'Tecnología',
    nivel: 'Auxiliar Técnico',
    duracion: '240 horas · 3 meses',
    turno: 'Noche',
    modalidad: 'Presencial',
    cuposTotales: 25,
    docente: '',
    resumen: '',
  });

  const [newActivity, setNewActivity] = useState({
    titulo: '',
    categoria: 'Talleres',
    estado: 'proxima',
    fecha: '20 Dic 2026',
    hora: '10:00 a. m. – 1:00 p. m.',
    lugar: 'Patio Central del CETPRO',
    resumen: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!newCourse.titulo.trim()) return;
    onAddCourse({
      id: `cur-${Date.now()}`,
      titulo: newCourse.titulo.trim(),
      categoria: newCourse.categoria,
      nivel: newCourse.nivel,
      duracion: newCourse.duracion.trim() || '200 horas',
      turno: newCourse.turno,
      modalidad: newCourse.modalidad,
      estadoInscripcion: 'abierta',
      cuposTotales: Number(newCourse.cuposTotales) || 25,
      cuposOcupados: 0,
      docente: newCourse.docente.trim() || 'Docente Especialista CETPRO',
      certificacion: 'Certificado Modular con valor oficial MINEDU',
      imagen:
        newCourse.categoria === 'Gastronomía'
          ? '/images/curso-gastronomia.jpg'
          : '/images/curso-tecnologia.jpg',
      resumen:
        newCourse.resumen.trim() ||
        'Módulo técnico-productivo con enfoque práctico orientado al mercado laboral.',
      temario: [
        'Fundamentos técnicos y seguridad en taller',
        'Prácticas guiadas con equipamiento profesional',
        'Proyecto aplicativo integrador y evaluación',
      ],
      horarios: [`Turno ${newCourse.turno} · Consultar detalle en secretaría`],
    });
    setNewCourse({
      titulo: '',
      categoria: 'Tecnología',
      nivel: 'Auxiliar Técnico',
      duracion: '240 horas · 3 meses',
      turno: 'Noche',
      modalidad: 'Presencial',
      cuposTotales: 25,
      docente: '',
      resumen: '',
    });
  };

  const handleCreateActivity = (e) => {
    e.preventDefault();
    if (!newActivity.titulo.trim()) return;
    onAddActivity({
      id: `act-${Date.now()}`,
      titulo: newActivity.titulo.trim(),
      categoria: newActivity.categoria,
      estado: newActivity.estado,
      fecha: newActivity.fecha.trim() || 'Próximamente',
      hora: newActivity.hora.trim() || '10:00 a. m.',
      lugar: newActivity.lugar.trim() || 'Sede CETPRO',
      publico: 'Comunidad educativa y público en general',
      destacada: false,
      imagen: '/images/actividad-feria.jpg',
      resumen:
        newActivity.resumen.trim() ||
        'Actividad institucional organizada por nuestro CETPRO para la comunidad.',
      detalles: [
        'Actividad abierta con participación de estudiantes y docentes.',
        'Orientación sobre cursos técnicos y matrículas vigentes.',
      ],
    });
    setNewActivity({
      titulo: '',
      categoria: 'Talleres',
      estado: 'proxima',
      fecha: '20 Dic 2026',
      hora: '10:00 a. m. – 1:00 p. m.',
      lugar: 'Patio Central del CETPRO',
      resumen: '',
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Panel de gestión CMS del CETPRO"
      onClick={onClose}
    >
      <div
        className="modal-card modal-card--wide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-card__header">
          <div>
            <h3>Panel Rápido CMS — Gestión del Portal</h3>
            <p>
              Los cambios se reflejan al instante en la web y se guardan localmente en tu navegador.
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar panel"
          >
            <IconX size={20} />
          </button>
        </div>

        <div className="cms-tabs" role="tablist">
          {[
            { id: 'inscripciones', label: 'Inscripciones y CETPRO' },
            { id: 'cursos', label: `Cursos (${courses.length})` },
            { id: 'actividades', label: `Actividades (${activities.length})` },
            { id: 'registros', label: `Pre-inscritos (${submissions.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`cms-tab ${activeTab === tab.id ? 'cms-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="modal-card__body">
          {activeTab === 'inscripciones' && (
            <div className="cms-section">
              <div className="cms-toggle-card">
                <div>
                  <h4>Estado global de inscripciones</h4>
                  <p>
                    Activa o desactiva las matrículas en toda la página (barra superior, portada, sección de inscripciones y cursos).
                  </p>
                </div>
                <label className="toggle-chip toggle-chip--lg">
                  <input
                    type="checkbox"
                    checked={enrollmentConfig.activas}
                    onChange={(e) =>
                      onUpdateEnrollmentConfig({ activas: e.target.checked })
                    }
                  />
                  <span className="toggle-chip__track" aria-hidden="true">
                    <span className="toggle-chip__thumb" />
                  </span>
                  <strong>
                    {enrollmentConfig.activas ? 'ACTIVAS' : 'CERRADAS'}
                  </strong>
                </label>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="cms-inst-name">Nombre de tu CETPRO</label>
                  <input
                    id="cms-inst-name"
                    type="text"
                    value={institution.nombre}
                    onChange={(e) =>
                      onUpdateInstitution({ nombre: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="cms-period">Periodo académico</label>
                  <input
                    id="cms-period"
                    type="text"
                    value={enrollmentConfig.periodo}
                    onChange={(e) =>
                      onUpdateEnrollmentConfig({ periodo: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="cms-close-date">Fecha de cierre</label>
                  <input
                    id="cms-close-date"
                    type="text"
                    value={enrollmentConfig.fechaCierre}
                    onChange={(e) =>
                      onUpdateEnrollmentConfig({ fechaCierre: e.target.value })
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="cms-start-classes">Inicio de clases</label>
                  <input
                    id="cms-start-classes"
                    type="text"
                    value={enrollmentConfig.inicioClases}
                    onChange={(e) =>
                      onUpdateEnrollmentConfig({ inicioClases: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cursos' && (
            <div className="cms-section">
              <h4>Cambiar estado de inscripción por curso</h4>
              <div className="cms-list">
                {courses.map((course) => (
                  <div key={course.id} className="cms-list-row">
                    <div>
                      <strong>{course.titulo}</strong>
                      <span>
                        {course.categoria} · {course.cuposOcupados}/{course.cuposTotales} cupos
                      </span>
                    </div>
                    <select
                      aria-label={`Estado de inscripción de ${course.titulo}`}
                      value={course.estadoInscripcion}
                      onChange={(e) =>
                        onChangeCourseStatus(course.id, e.target.value)
                      }
                    >
                      {Object.entries(ENROLLMENT_STATUS_META).map(([key, meta]) => (
                        <option key={key} value={key}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <form className="cms-add-form" onSubmit={handleCreateCourse}>
                <h4>
                  <IconPlus size={16} /> Publicar nuevo curso
                </h4>
                <div className="form-grid">
                  <div className="form-field form-field--full">
                    <label htmlFor="new-c-title">Nombre del curso *</label>
                    <input
                      id="new-c-title"
                      type="text"
                      value={newCourse.titulo}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, titulo: e.target.value }))
                      }
                      placeholder="Ej. Cosmetología y Estética Capilar"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-c-cat">Categoría</label>
                    <select
                      id="new-c-cat"
                      value={newCourse.categoria}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, categoria: e.target.value }))
                      }
                    >
                      {COURSE_CATEGORIES.filter((c) => c !== 'Todos').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-c-shift">Turno</label>
                    <select
                      id="new-c-shift"
                      value={newCourse.turno}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, turno: e.target.value }))
                      }
                    >
                      <option value="Mañana">Mañana</option>
                      <option value="Tarde">Tarde</option>
                      <option value="Noche">Noche</option>
                      <option value="Mañana y Tarde">Mañana y Tarde</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-c-dur">Duración</label>
                    <input
                      id="new-c-dur"
                      type="text"
                      value={newCourse.duracion}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, duracion: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-c-seats">Cupos totales</label>
                    <input
                      id="new-c-seats"
                      type="number"
                      min={5}
                      max={100}
                      value={newCourse.cuposTotales}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, cuposTotales: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field form-field--full">
                    <label htmlFor="new-c-desc">Descripción corta</label>
                    <input
                      id="new-c-desc"
                      type="text"
                      value={newCourse.resumen}
                      onChange={(e) =>
                        setNewCourse((p) => ({ ...p, resumen: e.target.value }))
                      }
                      placeholder="Resumen de lo que aprenderá el estudiante"
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn--primary btn--sm">
                  <IconPlus size={15} /> Agregar curso al portal
                </button>
              </form>
            </div>
          )}

          {activeTab === 'actividades' && (
            <div className="cms-section">
              <form className="cms-add-form" onSubmit={handleCreateActivity}>
                <h4>
                  <IconPlus size={16} /> Publicar nueva actividad CETPRO
                </h4>
                <div className="form-grid">
                  <div className="form-field form-field--full">
                    <label htmlFor="new-a-title">Título de la actividad *</label>
                    <input
                      id="new-a-title"
                      type="text"
                      value={newActivity.titulo}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, titulo: e.target.value }))
                      }
                      placeholder="Ej. Casa Abierta de Talleres Técnicos"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-a-cat">Categoría</label>
                    <select
                      id="new-a-cat"
                      value={newActivity.categoria}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, categoria: e.target.value }))
                      }
                    >
                      {ACTIVITY_CATEGORIES.filter((c) => c !== 'Todas').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-a-status">Estado</label>
                    <select
                      id="new-a-status"
                      value={newActivity.estado}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, estado: e.target.value }))
                      }
                    >
                      <option value="proxima">Próxima</option>
                      <option value="en_curso">En curso ahora</option>
                      <option value="realizada">Realizada</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-a-date">Fecha</label>
                    <input
                      id="new-a-date"
                      type="text"
                      value={newActivity.fecha}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, fecha: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="new-a-place">Lugar</label>
                    <input
                      id="new-a-place"
                      type="text"
                      value={newActivity.lugar}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, lugar: e.target.value }))
                      }
                    />
                  </div>
                  <div className="form-field form-field--full">
                    <label htmlFor="new-a-desc">Descripción</label>
                    <input
                      id="new-a-desc"
                      type="text"
                      value={newActivity.resumen}
                      onChange={(e) =>
                        setNewActivity((p) => ({ ...p, resumen: e.target.value }))
                      }
                      placeholder="Breve detalle de la actividad institucional"
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn--primary btn--sm">
                  <IconPlus size={15} /> Publicar actividad
                </button>
              </form>
            </div>
          )}

          {activeTab === 'registros' && (
            <div className="cms-section">
              {submissions.length === 0 ? (
                <div className="empty-inline">
                  <p>
                    Aún no hay pre-inscripciones registradas en esta sesión. Prueba enviando el formulario de Pre-inscripción para ver los registros aquí.
                  </p>
                </div>
              ) : (
                <div className="cms-list">
                  {submissions.map((item) => (
                    <div key={item.codigo} className="cms-list-row cms-list-row--stack">
                      <div>
                        <strong>
                          {item.nombre} · <code>{item.codigo}</code>
                        </strong>
                        <span>
                          {item.tipo} · {item.cursoTitulo} (Turno {item.turno})
                        </span>
                        <span>
                          DNI: {item.dni} · Tel: {item.telefono} · {item.fechaRegistro}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="modal-actions modal-actions--between">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onResetDemo}
            >
              Restaurar datos de ejemplo
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
              Listo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
