import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { ActivitiesSection } from './components/ActivitiesSection';
import { CmsAdminModal } from './components/CmsAdminModal';
import { CoursesSection } from './components/CoursesSection';
import { EnrollmentBannerSection } from './components/EnrollmentBannerSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import {
  ActivityDetailModal,
  CourseDetailModal,
  EnrollmentModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import {
  ENROLLMENT_STATUS_META,
  INITIAL_ACTIVITIES,
  INITIAL_COURSES,
  INITIAL_ENROLLMENT_CONFIG,
  INITIAL_INSTITUTION,
} from './data/cetproData';

const STORAGE_KEY = 'cetpro_portal_state_v1';

function loadStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadStoredState(), []);

  const [institution, setInstitution] = useState(
    () => saved?.institution || INITIAL_INSTITUTION
  );
  const [enrollmentConfig, setEnrollmentConfig] = useState(
    () => saved?.enrollmentConfig || INITIAL_ENROLLMENT_CONFIG
  );
  const [courses, setCourses] = useState(
    () => saved?.courses || INITIAL_COURSES
  );
  const [activities, setActivities] = useState(
    () => saved?.activities || INITIAL_ACTIVITIES
  );
  const [submissions, setSubmissions] = useState(
    () => saved?.submissions || []
  );
  const [rsvpIds, setRsvpIds] = useState(() => saved?.rsvpIds || []);

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [enrollmentModal, setEnrollmentModal] = useState({
    open: false,
    courseId: null,
  });
  const [cmsOpen, setCmsOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          institution,
          enrollmentConfig,
          courses,
          activities,
          submissions,
          rsvpIds,
        })
      );
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [institution, enrollmentConfig, courses, activities, submissions, rsvpIds]);

  useEffect(() => {
    document.title = `${institution.nombre} — Cursos, Actividades e Inscripciones`;
  }, [institution.nombre]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (msg) => setToast(msg);

  const openCourses = useMemo(() => {
    if (!enrollmentConfig.activas) return [];
    return courses.filter(
      (c) => ENROLLMENT_STATUS_META[c.estadoInscripcion]?.canEnroll
    );
  }, [courses, enrollmentConfig.activas]);

  const stats = useMemo(() => {
    const totalSeats = openCourses.reduce((acc, c) => acc + c.cuposTotales, 0);
    const occupiedSeats = openCourses.reduce(
      (acc, c) => acc + Math.min(c.cuposOcupados, c.cuposTotales),
      0
    );
    const availableSeats = Math.max(0, totalSeats - occupiedSeats);
    const upcomingActivitiesCount = activities.filter(
      (a) => a.estado === 'proxima' || a.estado === 'en_curso'
    ).length;

    return {
      totalCourses: courses.length,
      openCoursesCount: openCourses.length,
      totalSeats,
      occupiedSeats,
      availableSeats,
      upcomingActivitiesCount,
    };
  }, [activities, courses.length, openCourses]);

  const handleOpenEnrollment = (courseId = null) => {
    setEnrollmentModal({ open: true, courseId });
  };

  const handleSubmitEnrollment = (record) => {
    setSubmissions((prev) => [record, ...prev]);
    if (enrollmentConfig.activas && record.cursoId) {
      setCourses((prev) =>
        prev.map((course) => {
          if (course.id !== record.cursoId) return course;
          const nextOccupied = Math.min(
            course.cuposTotales,
            course.cuposOcupados + 1
          );
          const remaining = course.cuposTotales - nextOccupied;
          let nextStatus = course.estadoInscripcion;
          if (remaining === 0) {
            nextStatus = 'cerrada';
          } else if (remaining <= 4) {
            nextStatus = 'ultimos_cupos';
          }
          return {
            ...course,
            cuposOcupados: nextOccupied,
            estadoInscripcion: nextStatus,
          };
        })
      );
    }
    showToast(`Registro ${record.codigo} guardado correctamente`);
  };

  const handleToggleRsvp = (activityId) => {
    setRsvpIds((prev) => {
      const exists = prev.includes(activityId);
      showToast(
        exists
          ? 'Asistencia cancelada para esta actividad'
          : '¡Asistencia confirmada! Te esperamos en el CETPRO'
      );
      return exists ? prev.filter((id) => id !== activityId) : [...prev, activityId];
    });
  };

  const handleUpdateInstitution = (patch) => {
    setInstitution((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateEnrollmentConfig = (patch) => {
    setEnrollmentConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleChangeCourseStatus = (courseId, nextStatus) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, estadoInscripcion: nextStatus } : c
      )
    );
    showToast('Estado del curso actualizado');
  };

  const handleAddCourse = (newCourse) => {
    setCourses((prev) => [newCourse, ...prev]);
    showToast(`Curso "${newCourse.titulo}" publicado`);
  };

  const handleAddActivity = (newActivity) => {
    setActivities((prev) => [newActivity, ...prev]);
    showToast(`Actividad "${newActivity.titulo}" publicada`);
  };

  const handleResetDemo = () => {
    setInstitution(INITIAL_INSTITUTION);
    setEnrollmentConfig(INITIAL_ENROLLMENT_CONFIG);
    setCourses(INITIAL_COURSES);
    setActivities(INITIAL_ACTIVITIES);
    setSubmissions([]);
    setRsvpIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Datos de ejemplo restaurados');
  };

  return (
    <div className="portal-app">
      <Navbar
        institution={institution}
        enrollmentConfig={enrollmentConfig}
        openCoursesCount={stats.openCoursesCount}
        onOpenEnrollment={handleOpenEnrollment}
        onOpenCms={() => setCmsOpen(true)}
      />

      <main>
        <HeroSection
          institution={institution}
          enrollmentConfig={enrollmentConfig}
          stats={stats}
          onOpenEnrollment={handleOpenEnrollment}
        />

        <EnrollmentBannerSection
          enrollmentConfig={enrollmentConfig}
          openCourses={openCourses}
          onOpenEnrollment={handleOpenEnrollment}
          onSelectCourse={setSelectedCourse}
        />

        <CoursesSection
          courses={courses}
          globalEnrollmentActive={enrollmentConfig.activas}
          onSelectCourse={setSelectedCourse}
          onOpenEnrollment={handleOpenEnrollment}
        />

        <ActivitiesSection
          activities={activities}
          rsvpIds={rsvpIds}
          onToggleRsvp={handleToggleRsvp}
          onSelectActivity={setSelectedActivity}
        />
      </main>

      <FooterSection
        institution={institution}
        onOpenEnrollment={handleOpenEnrollment}
        onOpenCms={() => setCmsOpen(true)}
      />

      <CourseDetailModal
        course={selectedCourse}
        globalEnrollmentActive={enrollmentConfig.activas}
        onClose={() => setSelectedCourse(null)}
        onOpenEnrollment={handleOpenEnrollment}
      />

      <ActivityDetailModal
        activity={selectedActivity}
        isRsvped={selectedActivity ? rsvpIds.includes(selectedActivity.id) : false}
        onToggleRsvp={handleToggleRsvp}
        onClose={() => setSelectedActivity(null)}
      />

      {enrollmentModal.open && (
        <EnrollmentModal
          key={`${enrollmentModal.courseId || 'default'}-${enrollmentConfig.activas}`}
          initialCourseId={enrollmentModal.courseId}
          courses={courses}
          enrollmentConfig={enrollmentConfig}
          onClose={() => setEnrollmentModal({ open: false, courseId: null })}
          onSubmitEnrollment={handleSubmitEnrollment}
        />
      )}

      <CmsAdminModal
        isOpen={cmsOpen}
        onClose={() => setCmsOpen(false)}
        institution={institution}
        onUpdateInstitution={handleUpdateInstitution}
        enrollmentConfig={enrollmentConfig}
        onUpdateEnrollmentConfig={handleUpdateEnrollmentConfig}
        courses={courses}
        onChangeCourseStatus={handleChangeCourseStatus}
        onAddCourse={handleAddCourse}
        activities={activities}
        onAddActivity={handleAddActivity}
        submissions={submissions}
        onResetDemo={handleResetDemo}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
