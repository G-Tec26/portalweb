import { useState } from 'react';
import {
  IconArrowRight,
  IconGraduation,
  IconMenu,
  IconSliders,
  IconX,
} from './Icons';

export function Navbar({
  institution,
  enrollmentConfig,
  openCoursesCount,
  onOpenEnrollment,
  onOpenCms,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#inscripciones', label: 'Inscripciones' },
    { href: '#cursos', label: 'Cursos' },
    { href: '#actividades', label: 'Actividades' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div
        className={`announcement-bar ${
          enrollmentConfig.activas ? 'announcement-bar--open' : 'announcement-bar--closed'
        }`}
      >
        <div className="container announcement-bar__inner">
          <div className="announcement-bar__status">
            <span
              className={`status-dot ${
                enrollmentConfig.activas ? 'status-dot--live' : 'status-dot--muted'
              }`}
              aria-hidden="true"
            />
            {enrollmentConfig.activas ? (
              <span>
                <strong>Inscripciones activas</strong> · {enrollmentConfig.periodo} ·{' '}
                {openCoursesCount} {openCoursesCount === 1 ? 'curso disponible' : 'cursos disponibles'} · Cierre:{' '}
                {enrollmentConfig.fechaCierre}
              </span>
            ) : (
              <span>
                <strong>Inscripciones cerradas temporalmente</strong> · {enrollmentConfig.periodo} · Consulta próximas fechas
              </span>
            )}
          </div>
          <a href="#inscripciones" className="announcement-bar__link">
            {enrollmentConfig.activas ? 'Ver requisitos y matrícula' : 'Ver calendario'}
            <IconArrowRight size={14} />
          </a>
        </div>
      </div>

      <nav className="navbar" aria-label="Navegación principal">
        <div className="container navbar__inner">
          <a href="#inicio" className="brand" onClick={handleNavClick}>
            <span className="brand__emblem" aria-hidden="true">
              <IconGraduation size={22} />
            </span>
            <span className="brand__text">
              <span className="brand__name">{institution.nombre}</span>
              <span className="brand__sub">Educación Técnico-Productiva</span>
            </span>
          </a>

          <ul className="nav-links">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-links__item">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onOpenCms}
              title="Editar inscripciones, cursos y actividades en vivo"
            >
              <IconSliders size={15} />
              <span>Gestionar</span>
            </button>

            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onOpenEnrollment(null)}
            >
              <span>{enrollmentConfig.activas ? 'Pre-inscribirme' : 'Lista de espera'}</span>
              <IconArrowRight size={15} />
            </button>

            <button
              type="button"
              className="navbar__toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileOpen ? <IconX size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-menu">
            <div className="container mobile-menu__inner">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-menu__link"
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              ))}
              <div className="mobile-menu__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnrollment(null);
                  }}
                >
                  {enrollmentConfig.activas ? 'Pre-inscribirme ahora' : 'Unirme a lista de espera'}
                </button>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCms();
                  }}
                >
                  <IconSliders size={16} />
                  Gestionar portal (CMS)
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
