import { useEffect, useState } from 'react';
import {
  ACTIVITY_STATUS_META,
  ENROLLMENT_STATUS_META,
} from '../data/cetproData';
import {
  IconAward,
  IconCalendar,
  IconCheck,
  IconClock,
  IconMapPin,
  IconUsers,
  IconX,
} from './Icons';

function ModalShell({ title, subtitle, onClose, children, wide = false }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`modal-card ${wide ? 'modal-card--wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-card__header">
          <div>
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            <IconX size={20} />
          </button>
        </div>
        <div className="modal-card__body">{children}</div>
      </div>
    </div>
  );
}

export function CourseDetailModal({
  course,
  globalEnrollmentActive,
  onClose,
  onOpenEnrollment,
}) {
  if (!course) return null;

  const effectiveStatus = globalEnrollmentActive
    ? course.estadoInscripcion
    : course.estadoInscripcion === 'proximamente'
      ? 'proximamente'
      : 'cerrada';
  const statusMeta = ENROLLMENT_STATUS_META[effectiveStatus];
  const seatsLeft = Math.max(0, course.cuposTotales - course.cuposOcupados);
  const canEnroll = statusMeta.canEnroll && seatsLeft > 0;

  return (
    <ModalShell
      title={course.titulo}
      subtitle={`${course.categoria} · ${course.nivel} · ${course.modalidad}`}
      onClose={onClose}
    >
      <div className="detail-hero">
        <img src={course.imagen} alt={course.titulo} className="detail-hero__img" />
        <span className={`pill pill--${statusMeta.tone} detail-hero__badge`}>
          {statusMeta.label}
        </span>
      </div>

      <p className="detail-lead">{course.resumen}</p>

      <div className="detail-info-grid">
        <div className="detail-info-box">
          <span>Duración</span>
          <strong>{course.duracion}</strong>
        </div>
        <div className="detail-info-box">
          <span>Turno</span>
          <strong>{course.turno}</strong>
        </div>
        <div className="detail-info-box">
          <span>Docente a cargo</span>
          <strong>{course.docente}</strong>
        </div>
        <div className="detail-info-box">
          <span>Vacantes</span>
          <strong>
            {seatsLeft} libres de {course.cuposTotales}
          </strong>
        </div>
      </div>

      <div className="detail-section">
        <h4>
          <IconAward size={17} /> Certificación
        </h4>
        <p>{course.certificacion}</p>
      </div>

      <div className="detail-section">
        <h4>Temario / Módulos de aprendizaje</h4>
        <ul className="check-list">
          {course.temario.map((tema) => (
            <li key={tema}>
              <span className="check-list__icon">
                <IconCheck size={13} />
              </span>
              <span>{tema}</span>
            </li>
          ))}
        </ul>
      </div>

      {course.horarios?.length > 0 && (
        <div className="detail-section">
          <h4>Horarios referenciales</h4>
          <ul className="schedule-list">
            {course.horarios.map((h) => (
              <li key={h}>
                <IconClock size={15} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="modal-actions">
        <button type="button" className="btn btn--outline" onClick={onClose}>
          Cerrar
        </button>
        {canEnroll ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              onClose();
              onOpenEnrollment(course.id);
            }}
          >
            Pre-inscribirme en este curso
          </button>
        ) : (
          <button
            type="button"
            className="btn btn--subtle"
            onClick={() => {
              onClose();
              onOpenEnrollment(null);
            }}
          >
            Dejar mis datos para próxima apertura
          </button>
        )}
      </div>
    </ModalShell>
  );
}

export function ActivityDetailModal({
  activity,
  isRsvped,
  onToggleRsvp,
  onClose,
}) {
  if (!activity) return null;

  const statusMeta = ACTIVITY_STATUS_META[activity.estado];

  return (
    <ModalShell
      title={activity.titulo}
      subtitle={`${activity.categoria} · ${statusMeta.label}`}
      onClose={onClose}
    >
      <div className="detail-hero">
        <img src={activity.imagen} alt={activity.titulo} className="detail-hero__img" />
        <span className={`pill pill--activity-${statusMeta.tone} detail-hero__badge`}>
          {statusMeta.label}
        </span>
      </div>

      <p className="detail-lead">{activity.resumen}</p>

      <div className="detail-info-grid">
        <div className="detail-info-box">
          <span>
            <IconCalendar size={14} /> Fecha
          </span>
          <strong>{activity.fecha}</strong>
        </div>
        <div className="detail-info-box">
          <span>
            <IconClock size={14} /> Horario
          </span>
          <strong>{activity.hora}</strong>
        </div>
        <div className="detail-info-box">
          <span>
            <IconMapPin size={14} /> Lugar
          </span>
          <strong>{activity.lugar}</strong>
        </div>
        <div className="detail-info-box">
          <span>
            <IconUsers size={14} /> Dirigido a
          </span>
          <strong>{activity.publico}</strong>
        </div>
      </div>

      {activity.detalles?.length > 0 && (
        <div className="detail-section">
          <h4>Programa y aspectos destacados</h4>
          <ul className="check-list">
            {activity.detalles.map((item) => (
              <li key={item}>
                <span className="check-list__icon">
                  <IconCheck size={13} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="modal-actions">
        <button type="button" className="btn btn--outline" onClick={onClose}>
          Cerrar
        </button>
        {activity.estado !== 'realizada' && (
          <button
            type="button"
            className={`btn ${isRsvped ? 'btn--success-soft' : 'btn--primary'}`}
            onClick={() => onToggleRsvp(activity.id)}
          >
            {isRsvped ? (
              <>
                <IconCheck size={16} />
                <span>Asistencia confirmada</span>
              </>
            ) : (
              <span>Confirmar mi asistencia</span>
            )}
          </button>
        )}
      </div>
    </ModalShell>
  );
}

export function EnrollmentModal({
  initialCourseId,
  courses,
  enrollmentConfig,
  onClose,
  onSubmitEnrollment,
}) {
  const openCourses = enrollmentConfig.activas
    ? courses.filter(
        (c) =>
          ENROLLMENT_STATUS_META[c.estadoInscripcion]?.canEnroll &&
          c.cuposOcupados < c.cuposTotales
      )
    : [];

  const selectableCourses = enrollmentConfig.activas ? openCourses : courses;

  const defaultCourseId =
    initialCourseId && selectableCourses.some((c) => c.id === initialCourseId)
      ? initialCourseId
      : selectableCourses[0]?.id || '';

  const [form, setForm] = useState(() => ({
    nombre: '',
    dni: '',
    telefono: '',
    correo: '',
    cursoId: defaultCourseId,
    turno: 'Mañana',
    comentarios: '',
  }));
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = form.nombre.trim();
    const cleanDni = form.dni.trim();
    const cleanPhone = form.telefono.trim();

    if (cleanName.length < 4) {
      setError('Por favor ingresa tus nombres y apellidos completos.');
      return;
    }
    if (!/^\d{8,12}$/.test(cleanDni)) {
      setError('Ingresa un número de DNI o Carné de Extranjería válido (8 a 12 dígitos).');
      return;
    }
    if (cleanPhone.length < 7) {
      setError('Ingresa un teléfono o WhatsApp de contacto válido.');
      return;
    }
    if (!form.cursoId) {
      setError('Selecciona un curso de interés.');
      return;
    }

    const selectedCourse = courses.find((c) => c.id === form.cursoId);
    const code = `CET-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      codigo: code,
      tipo: enrollmentConfig.activas ? 'Pre-inscripción' : 'Lista de espera',
      nombre: cleanName,
      dni: cleanDni,
      telefono: cleanPhone,
      correo: form.correo.trim() || 'No especificado',
      cursoId: form.cursoId,
      cursoTitulo: selectedCourse?.titulo || 'Curso CETPRO',
      turno: form.turno,
      comentarios: form.comentarios.trim(),
      fechaRegistro: new Date().toLocaleString('es-PE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onSubmitEnrollment(record);
    setReceipt(record);
  };

  return (
    <ModalShell
      title={
        enrollmentConfig.activas
          ? 'Pre-inscripción en línea CETPRO'
          : 'Registro en lista de espera'
      }
      subtitle={
        enrollmentConfig.activas
          ? `${enrollmentConfig.periodo} · Reserva tu vacante sin colas`
          : 'Te notificaremos apenas abramos las inscripciones del siguiente periodo'
      }
      onClose={onClose}
    >
      {receipt ? (
        <div className="receipt-box">
          <div className="receipt-box__icon">
            <IconCheck size={28} />
          </div>
          <h4>
            {receipt.tipo === 'Pre-inscripción'
              ? '¡Tu pre-inscripción fue registrada!'
              : '¡Te anotamos en la lista de espera!'}
          </h4>
          <p>
            Guarda tu código de registro para confirmar tu matrícula en secretaría académica del CETPRO.
          </p>

          <div className="receipt-code">
            <span>Código de constancia</span>
            <strong>{receipt.codigo}</strong>
          </div>

          <div className="receipt-summary">
            <div>
              <span>Postulante</span>
              <strong>{receipt.nombre}</strong>
            </div>
            <div>
              <span>Documento</span>
              <strong>{receipt.dni}</strong>
            </div>
            <div>
              <span>Curso elegido</span>
              <strong>{receipt.cursoTitulo}</strong>
            </div>
            <div>
              <span>Turno preferido</span>
              <strong>{receipt.turno}</strong>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn--primary btn--full" onClick={onClose}>
              Entendido, volver al portal
            </button>
          </div>
        </div>
      ) : (
        <form className="form-grid" onSubmit={handleSubmit} noValidate>
          {error && (
            <div className="form-alert" role="alert">
              {error}
            </div>
          )}

          <div className="form-field form-field--full">
            <label htmlFor="enroll-course">
              {enrollmentConfig.activas
                ? 'Curso con vacantes disponibles *'
                : 'Curso de tu interés *'}
            </label>
            <select
              id="enroll-course"
              name="cursoId"
              value={form.cursoId}
              onChange={handleChange}
              required
            >
              {selectableCourses.length === 0 ? (
                <option value="">No hay cursos con vacantes disponibles</option>
              ) : (
                selectableCourses.map((course) => {
                  const left = Math.max(0, course.cuposTotales - course.cuposOcupados);
                  return (
                    <option key={course.id} value={course.id}>
                      {course.titulo}{' '}
                      {enrollmentConfig.activas ? `(${left} vacantes libres)` : ''}
                    </option>
                  );
                })
              )}
            </select>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="enroll-name">Nombres y apellidos completos *</label>
            <input
              id="enroll-name"
              name="nombre"
              type="text"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. María Fernanda Torres Quispe"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="enroll-dni">DNI / C.E. *</label>
            <input
              id="enroll-dni"
              name="dni"
              type="text"
              inputMode="numeric"
              maxLength={12}
              value={form.dni}
              onChange={handleChange}
              placeholder="8 dígitos"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="enroll-phone">Celular / WhatsApp *</label>
            <input
              id="enroll-phone"
              name="telefono"
              type="tel"
              value={form.telefono}
              onChange={handleChange}
              placeholder="Ej. 987 654 321"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="enroll-email">Correo electrónico</label>
            <input
              id="enroll-email"
              name="correo"
              type="email"
              value={form.correo}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div className="form-field">
            <label htmlFor="enroll-shift">Turno de preferencia</label>
            <select
              id="enroll-shift"
              name="turno"
              value={form.turno}
              onChange={handleChange}
            >
              <option value="Mañana">Turno Mañana</option>
              <option value="Tarde">Turno Tarde</option>
              <option value="Noche">Turno Noche</option>
            </select>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="enroll-notes">Consulta adicional (opcional)</label>
            <textarea
              id="enroll-notes"
              name="comentarios"
              rows={2}
              value={form.comentarios}
              onChange={handleChange}
              placeholder="¿Tienes alguna consulta sobre horarios o convalidaciones?"
            />
          </div>

          <div className="modal-actions form-field--full">
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={selectableCourses.length === 0}
            >
              {enrollmentConfig.activas
                ? 'Confirmar pre-inscripción'
                : 'Registrarme en lista de espera'}
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}
