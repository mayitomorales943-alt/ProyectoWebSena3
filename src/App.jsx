import { useState, useEffect } from 'react';
import './App.css';

// Componente de Icono SVG
function Icon({ name, size = 20, className = "" }) {
  const icons = {
    mail: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
    lock: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />,
    user: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
    book: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />,
    play: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    clock: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
    dashboard: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />,
    certificate: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
    settings: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />,
    logout: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />,
    search: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
    moon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />,
    sun: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m12.022 11.314l-.707.707M12 7a5 5 0 100 10 5 5 0 000-10z" />,
    edit: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />,
    trash: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />,
    plus: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />,
    close: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  };

  return (
    <svg className={`svg-icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
      {icons[name] || null}
    </svg>
  );
}

// Cursos semilla por defecto
const INITIAL_COURSES = [
  { id: 1, title: 'Introducción a React 18', category: 'Desarrollo Web', progress: 75, duration: '4h 30m', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Diseño UX/UI Avanzado', category: 'Diseño', progress: 30, duration: '6h 15m', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'JavaScript Moderno ES6+', category: 'Programación', progress: 100, duration: '8h 00m', image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Backend con Node.js y Express', category: 'Desarrollo Web', progress: 10, duration: '10h 45m', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
];

function App() {
  // Estado de configuración de la aplicación
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sena_theme');
    if (saved === 'light') return 'light-indigo';
    if (saved === 'dark') return 'dark-indigo';
    return saved || 'light-indigo';
  });
  const [view, setView] = useState('login'); // 'login' (iniciar sesión), 'register' (registro), 'dashboard' (tablero)
  const [dashboardView, setDashboardView] = useState('stats'); // 'stats' (estadísticas), 'courses' (cursos), 'certificates' (certificados), 'settings' (configuración)
  
  // Estados de autenticación
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('sena_users');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUser, setCurrentUser] = useState(null);

  // Estado de cursos dinámicos (CRUD)
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('sena_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  // Formularios de autenticación
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  
  // Estado del formulario de configuración
  const [profileForm, setProfileForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  // Estado del formulario de curso (Modal CRUD)
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({ title: '', category: 'Desarrollo Web', progress: 0, duration: '1h 00m', image: '' });
  const [editingCourseId, setEditingCourseId] = useState(null); // null = Crear, number = Editar

  // Estados de notificaciones y retroalimentación
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Sincronizar estado con LocalStorage
  useEffect(() => {
    localStorage.setItem('sena_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sena_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('sena_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Sincronizar formulario de perfil cuando currentUser inicia sesión/cambia
  useEffect(() => {
    if (currentUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProfileForm({ name: currentUser.name, email: currentUser.email, password: '', confirmPassword: '' });
    }
  }, [currentUser]);

  // Operaciones de autenticación
  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    const user = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setView('dashboard');
      setDashboardView('stats');
    } else {
      setError('Credenciales incorrectas. Verifica tu correo y contraseña.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    
    if (users.some(u => u.email === registerForm.email)) {
      setError('Ya existe un usuario con este correo electrónico.');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: registerForm.name,
      email: registerForm.email,
      password: registerForm.password
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setView('dashboard');
    setDashboardView('stats');
    setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
    setLoginForm({ email: '', password: '' });
  };

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev.startsWith('light-')) {
        return prev.replace('light-', 'dark-');
      } else if (prev.startsWith('dark-')) {
        if (prev === 'dark-cyberpunk') {
          return 'light-indigo';
        }
        return prev.replace('dark-', 'light-');
      }
      return prev === 'light' ? 'dark-indigo' : 'light-indigo';
    });
  };

  // Actualización de perfil (Interacción con la interfaz de vista de configuración)
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      setError('Los campos no pueden estar vacíos.');
      return;
    }

    if (profileForm.password) {
      if (profileForm.password !== profileForm.confirmPassword) {
        setError('Las contraseñas nuevas no coinciden.');
        return;
      }
      if (profileForm.password.length < 4) {
        setError('La contraseña debe tener al menos 4 caracteres.');
        return;
      }
    }

    // Actualizar arreglo global de usuarios
    const updatedUsers = users.map(u => {
      if (u.id === currentUser.id) {
        const updated = { ...u, name: profileForm.name, email: profileForm.email };
        if (profileForm.password) {
          updated.password = profileForm.password;
        }
        return updated;
      }
      return u;
    });

    const updatedUser = { ...currentUser, name: profileForm.name, email: profileForm.email };
    if (profileForm.password) {
      updatedUser.password = profileForm.password;
    }
    
    setUsers(updatedUsers);
    setCurrentUser(updatedUser);
    setProfileForm(prev => ({ ...prev, password: '', confirmPassword: '' }));
    setSuccess('Perfil actualizado con éxito.');
    setTimeout(() => setSuccess(''), 4000);
  };

  // Operaciones CRUD de cursos
  const openAddCourseModal = () => {
    setEditingCourseId(null);
    setCourseForm({ title: '', category: 'Desarrollo Web', progress: 0, duration: '2h 00m', image: '' });
    setIsCourseModalOpen(true);
  };

  const openEditCourseModal = (course) => {
    setEditingCourseId(course.id);
    setCourseForm({
      title: course.title,
      category: course.category,
      progress: course.progress,
      duration: course.duration,
      image: course.image
    });
    setIsCourseModalOpen(true);
  };

  const handleSaveCourse = (e) => {
    e.preventDefault();

    if (!courseForm.title.trim()) {
      alert('Por favor, ingresa el título del curso.');
      return;
    }

    // Imagen por defecto si no se proporciona ninguna
    const courseImage = courseForm.image.trim() || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';

    if (editingCourseId) {
      // Actualizar
      const updated = courses.map(c => {
        if (c.id === editingCourseId) {
          return {
            ...c,
            title: courseForm.title,
            category: courseForm.category,
            progress: parseInt(courseForm.progress, 10),
            duration: courseForm.duration,
            image: courseImage
          };
        }
        return c;
      });
      setCourses(updated);
    } else {
      // Crear
      const newCourse = {
        id: Date.now(),
        title: courseForm.title,
        category: courseForm.category,
        progress: parseInt(courseForm.progress, 10) || 0,
        duration: courseForm.duration,
        image: courseImage
      };
      setCourses([newCourse, ...courses]);
    }

    setIsCourseModalOpen(false);
  };

  const handleDeleteCourse = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      const filtered = courses.filter(c => c.id !== id);
      setCourses(filtered);
    }
  };

  // Cálculos auxiliares para estadísticas
  const totalCoursesCount = courses.length;
  const completedCoursesCount = courses.filter(c => c.progress === 100).length;
  const inProgressCoursesCount = totalCoursesCount - completedCoursesCount;

  // RENDERIZADO DE VISTAS
  const renderBackgroundBlobs = () => (
    <div className="bg-blobs">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
    </div>
  );

  if (view === 'login') {
    return (
      <div className="auth-container">
        {renderBackgroundBlobs()}
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo-container">
              <Icon name="book" size={32} />
            </div>
            <h1>Bienvenido de nuevo</h1>
            <p>Inicia sesión para continuar tu aprendizaje</p>
          </div>

          {error && <div className="alert-error"><Icon name="lock" size={16} />{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Correo Electrónico</label>
              <div className="input-wrapper">
                <Icon name="mail" size={20} className="input-icon" />
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="ejemplo@sena.edu.co"
                  required
                  value={loginForm.email}
                  onChange={e => setLoginForm({...loginForm, email: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <div className="input-wrapper">
                <Icon name="lock" size={20} className="input-icon" />
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••"
                  required
                  value={loginForm.password}
                  onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              Iniciar Sesión
            </button>
          </form>

          <div className="auth-footer">
            ¿No tienes una cuenta? 
            <button onClick={() => { setView('register'); setError(''); }}>Regístrate aquí</button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'register') {
    return (
      <div className="auth-container">
        {renderBackgroundBlobs()}
        <div className="auth-card">
          <div className="auth-header">
            <div className="logo-container">
              <Icon name="user" size={32} />
            </div>
            <h1>Crea tu cuenta</h1>
            <p>Únete a la plataforma educativa de SENA</p>
          </div>

          {error && <div className="alert-error"><Icon name="settings" size={16} />{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Nombre Completo</label>
              <div className="input-wrapper">
                <Icon name="user" size={20} className="input-icon" />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Juan Pérez"
                  required
                  value={registerForm.name}
                  onChange={e => setRegisterForm({...registerForm, name: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Correo Electrónico</label>
              <div className="input-wrapper">
                <Icon name="mail" size={20} className="input-icon" />
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="ejemplo@sena.edu.co"
                  required
                  value={registerForm.email}
                  onChange={e => setRegisterForm({...registerForm, email: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <div className="input-wrapper">
                <Icon name="lock" size={20} className="input-icon" />
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••"
                  required
                  value={registerForm.password}
                  onChange={e => setRegisterForm({...registerForm, password: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Confirmar Contraseña</label>
              <div className="input-wrapper">
                <Icon name="lock" size={20} className="input-icon" />
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="••••••••"
                  required
                  value={registerForm.confirmPassword}
                  onChange={e => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              Completar Registro
            </button>
          </form>

          <div className="auth-footer">
            ¿Ya tienes una cuenta? 
            <button onClick={() => { setView('login'); setError(''); }}>Inicia sesión</button>
          </div>
        </div>
      </div>
    );
  }

  // MAIN DASHBOARD LAYOUT
  return (
    <div className="dashboard-layout">
      {renderBackgroundBlobs()}
      
      {/* Barra lateral */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">P</div>
          <h2>Plataforma</h2>
        </div>
        
        <nav className="nav-menu">
          <div 
            className={`nav-item ${dashboardView === 'stats' ? 'active' : ''}`}
            onClick={() => setDashboardView('stats')}
          >
            <Icon name="dashboard" /> Tablero General
          </div>
          <div 
            className={`nav-item ${dashboardView === 'courses' ? 'active' : ''}`}
            onClick={() => setDashboardView('courses')}
          >
            <Icon name="book" /> Mis Cursos
          </div>
          <div 
            className={`nav-item ${dashboardView === 'certificates' ? 'active' : ''}`}
            onClick={() => setDashboardView('certificates')}
          >
            <Icon name="certificate" /> Certificados
          </div>
          <div 
            className={`nav-item ${dashboardView === 'settings' ? 'active' : ''}`}
            onClick={() => setDashboardView('settings')}
          >
            <Icon name="settings" /> Configuración
          </div>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-profile-sm">
            <div className="avatar">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="user-info-sm">
              <h4>{currentUser?.name || 'Usuario'}</h4>
              <p>Estudiante Activo</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Área de contenido */}
      <main className="main-content">
        <div className="top-bar">
          <div className="search-bar">
            <Icon name="search" size={18} />
            <input type="text" placeholder="Buscar cursos..." />
          </div>
          
          <div className="top-actions">
            <button className="icon-btn" onClick={toggleTheme} title="Cambiar Tema">
              <Icon name={theme.startsWith('light-') ? 'moon' : 'sun'} />
            </button>
            <button className="btn-logout" onClick={handleLogout}>
              <Icon name="logout" size={18} /> Salir
            </button>
          </div>
        </div>

        {/* 1. VISTA: ESTADÍSTICAS (TABLERO GENERAL) */}
        {dashboardView === 'stats' && (
          <>
            <div className="welcome-section">
              <h1>Hola, <span className="text-gradient">{currentUser?.name?.split(' ')[0] || 'Estudiante'}</span> 👋</h1>
              <p>Continúa tu aprendizaje, tienes {inProgressCoursesCount} cursos en progreso.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-info">
                  <h3>Cursos Activos</h3>
                  <div className="value">{inProgressCoursesCount}</div>
                </div>
                <div className="stat-icon blue"><Icon name="play" size={24} /></div>
              </div>
              <div className="stat-card">
                <div className="stat-info">
                  <h3>Completados</h3>
                  <div className="value">{completedCoursesCount}</div>
                </div>
                <div className="stat-icon green"><Icon name="certificate" size={24} /></div>
              </div>
              <div className="stat-card">
                <div className="stat-info">
                  <h3>Total Cursos</h3>
                  <div className="value">{totalCoursesCount}</div>
                </div>
                <div className="stat-icon purple"><Icon name="book" size={24} /></div>
              </div>
            </div>

            <div className="courses-section">
              <div className="section-header">
                <h2>Catálogo Rápido</h2>
                <button className="btn-text" onClick={() => setDashboardView('courses')}>Ver / Administrar Todos</button>
              </div>
              
              <div className="courses-grid">
                {courses.slice(0, 3).map(course => (
                  <div className="course-card" key={course.id}>
                    <div className="course-img">
                      <div className="course-badge">{course.category}</div>
                      <img src={course.image} alt={course.title} />
                    </div>
                    <div className="course-content">
                      <div className="course-category">{course.category}</div>
                      <h3>{course.title}</h3>
                      <div className="course-meta">
                        <span className="meta-item"><Icon name="clock" size={14} /> {course.duration}</span>
                      </div>
                      
                      <div className="progress-container">
                        <div className="progress-header">
                          <span>Progreso</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="progress-bar-bg">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 2. VISTA: MIS CURSOS (CATÁLOGO CRUD) */}
        {dashboardView === 'courses' && (
          <div className="courses-section">
            <div className="section-header">
              <div>
                <h2>Administración de Cursos (CRUD)</h2>
                <p>Crea, edita, o elimina asignaturas en la plataforma en tiempo real</p>
              </div>
              <button className="btn-add" onClick={openAddCourseModal}>
                <Icon name="plus" size={18} /> Agregar Curso
              </button>
            </div>

            <div className="courses-grid" style={{ marginTop: '2rem' }}>
              {courses.map(course => (
                <div className="course-card" key={course.id}>
                  <div className="course-img">
                    <div className="course-badge">{course.category}</div>
                    <img src={course.image} alt={course.title} />
                  </div>
                  <div className="course-content">
                    <div className="course-category">{course.category}</div>
                    <h3>{course.title}</h3>
                    <div className="course-meta">
                      <span className="meta-item"><Icon name="clock" size={14} /> {course.duration}</span>
                    </div>

                    <div className="progress-container">
                      <div className="progress-header">
                        <span>Progreso</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>

                    {/* Acciones CRUD */}
                    <div className="course-actions">
                      <button className="btn-edit-course" onClick={() => openEditCourseModal(course)}>
                        <Icon name="edit" size={14} /> Editar
                      </button>
                      <button className="btn-delete-course" onClick={() => handleDeleteCourse(course.id)}>
                        <Icon name="trash" size={14} /> Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem', color: 'var(--text-secondary)' }}>
                  <p>No hay cursos registrados. ¡Haz clic en "Agregar Curso" para registrar tu primer curso!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. VISTA: CERTIFICADOS */}
        {dashboardView === 'certificates' && (
          <div className="courses-section">
            <h2>Tus Certificados Obtenidos</h2>
            <p style={{ marginBottom: '2rem' }}>Aquí aparecen los cursos que has completado al 100%</p>

            <div className="certificates-grid">
              {courses.filter(c => c.progress === 100).map(course => (
                <div className="certificate-card" key={course.id}>
                  <div className="cert-icon-wrapper">
                    <Icon name="certificate" size={40} />
                  </div>
                  <h3>Certificado de {course.title}</h3>
                  <p>Completado con éxito ({course.duration})</p>
                  <button 
                    className="btn-download"
                    onClick={() => alert(`Simulación: Descargando certificado de "${course.title}" en formato PDF.`)}
                  >
                    Descargar Certificado
                  </button>
                </div>
              ))}
              {courses.filter(c => c.progress === 100).length === 0 && (
                <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
                  <Icon name="certificate" size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                  <h3>Aún no tienes certificados</h3>
                  <p>Completa el progreso de algún curso al 100% en la pestaña "Mis Cursos" para generar su certificado.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. VISTA: CONFIGURACIÓN (ACTUALIZACIÓN INTERACTIVA DE PERFIL) */}
        {dashboardView === 'settings' && (
          <div className="courses-section">
            <h2 style={{ marginBottom: '2rem' }}>Configuración de Cuenta</h2>
            
            {success && <div className="alert-success"><Icon name="user" size={16} /> {success}</div>}
            {error && <div className="alert-error"><Icon name="lock" size={16} /> {error}</div>}

            <div className="config-layout">
              <div className="config-avatar-section">
                <div className="avatar-large">
                  {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <h3>{currentUser?.name}</h3>
                <p style={{ fontSize: '0.85rem' }}>Estudiante del SENA</p>
              </div>

              <div className="config-form-section">
                <h2>Información Personal</h2>
                <form onSubmit={handleUpdateProfile}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Nombre Completo</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        style={{ paddingLeft: '1rem' }} 
                        value={profileForm.name}
                        onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Correo Electrónico</label>
                      <input 
                        type="email" 
                        className="form-input" 
                        style={{ paddingLeft: '1rem' }} 
                        value={profileForm.email}
                        onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Nueva Contraseña (Opcional)</label>
                      <input 
                        type="password" 
                        className="form-input" 
                        placeholder="Dejar vacío para no cambiar"
                        style={{ paddingLeft: '1rem' }} 
                        value={profileForm.password || ''}
                        onChange={e => setProfileForm({ ...profileForm, password: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label>Confirmar Nueva Contraseña</label>
                      <input 
                        type="password" 
                        className="form-input" 
                        placeholder="Confirmar nueva contraseña"
                        style={{ paddingLeft: '1rem' }} 
                        value={profileForm.confirmPassword || ''}
                        onChange={e => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-primary" style={{ maxWidth: '200px' }}>
                    Guardar Cambios
                  </button>
                </form>
              </div>
            </div>

            <div className="theme-selector-card">
              <h3>Tema Visual</h3>
              <p>Personaliza el aspecto visual de tu plataforma de aprendizaje</p>
              <div className="theme-grid">
                <div 
                  className={`theme-card ${theme.endsWith('-indigo') ? 'active' : ''}`}
                  onClick={() => {
                    const mode = theme.startsWith('light-') ? 'light' : 'dark';
                    setTheme(`${mode}-indigo`);
                  }}
                >
                  <div className="theme-swatch">
                    <div className="swatch-color" style={{ backgroundColor: '#6366f1' }}></div>
                    <div className="swatch-color" style={{ backgroundColor: '#ec4899' }}></div>
                  </div>
                  <span className="theme-card-name">Indigo Sunset</span>
                </div>

                <div 
                  className={`theme-card ${theme.endsWith('-emerald') ? 'active' : ''}`}
                  onClick={() => {
                    const mode = theme.startsWith('light-') ? 'light' : 'dark';
                    setTheme(`${mode}-emerald`);
                  }}
                >
                  <div className="theme-swatch">
                    <div className="swatch-color" style={{ backgroundColor: '#059669' }}></div>
                    <div className="swatch-color" style={{ backgroundColor: '#06b6d4' }}></div>
                  </div>
                  <span className="theme-card-name">Emerald Tech</span>
                </div>

                <div 
                  className={`theme-card ${theme.endsWith('-ocean') ? 'active' : ''}`}
                  onClick={() => {
                    const mode = theme.startsWith('light-') ? 'light' : 'dark';
                    setTheme(`${mode}-ocean`);
                  }}
                >
                  <div className="theme-swatch">
                    <div className="swatch-color" style={{ backgroundColor: '#0284c7' }}></div>
                    <div className="swatch-color" style={{ backgroundColor: '#3b82f6' }}></div>
                  </div>
                  <span className="theme-card-name">Ocean Breeze</span>
                </div>

                <div 
                  className={`theme-card ${theme === 'dark-cyberpunk' ? 'active' : ''}`}
                  onClick={() => setTheme('dark-cyberpunk')}
                >
                  <div className="theme-swatch">
                    <div className="swatch-color" style={{ backgroundColor: '#f43f5e' }}></div>
                    <div className="swatch-color" style={{ backgroundColor: '#06b6d4' }}></div>
                  </div>
                  <span className="theme-card-name">Cyberpunk Neon</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL CRUD */}
      {isCourseModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-container">
            <div className="modal-header">
              <h2>{editingCourseId ? 'Editar Curso' : 'Agregar Nuevo Curso'}</h2>
              <button className="btn-close" onClick={() => setIsCourseModalOpen(false)}>
                <Icon name="close" />
              </button>
            </div>

            <form onSubmit={handleSaveCourse}>
              <div className="form-group">
                <label>Título del Curso</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }}
                  placeholder="Ej. Programación Orientada a Objetos"
                  required
                  value={courseForm.title}
                  onChange={e => setCourseForm({ ...courseForm, title: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Categoría</label>
                <select 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }}
                  value={courseForm.category}
                  onChange={e => setCourseForm({ ...courseForm, category: e.target.value })}
                >
                  <option value="Desarrollo Web">Desarrollo Web</option>
                  <option value="Programación">Programación</option>
                  <option value="Diseño">Diseño</option>
                  <option value="Bases de Datos">Bases de Datos</option>
                </select>
              </div>

              <div className="form-grid" style={{ marginBottom: '0' }}>
                <div className="form-group">
                  <label>Duración</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ paddingLeft: '1rem' }}
                    placeholder="Ej. 6h 30m"
                    required
                    value={courseForm.duration}
                    onChange={e => setCourseForm({ ...courseForm, duration: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Progreso (%)</label>
                  <input 
                    type="number" 
                    min="0" 
                    max="100" 
                    className="form-input" 
                    style={{ paddingLeft: '1rem' }}
                    required
                    value={courseForm.progress}
                    onChange={e => setCourseForm({ ...courseForm, progress: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>URL de la Imagen (Opcional)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: '1rem' }}
                  placeholder="https://ejemplo.com/imagen.jpg"
                  value={courseForm.image}
                  onChange={e => setCourseForm({ ...courseForm, image: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setIsCourseModalOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  {editingCourseId ? 'Guardar Cambios' : 'Crear Curso'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
