import React, { useState, useEffect } from 'react';

// ============================================================================
// DATOS SEMILLA (INITIAL SEED DATA)
// ============================================================================
// Estos datos se cargarán por primera vez si no existen datos en el LocalStorage.
const EQUIPOS_INICIALES = [
  {
    id: 'EQ-001',
    nombre: 'Multímetro Digital Fluke 115',
    categoria: 'Electrónica',
    serial: 'FLK-115-9831',
    estado: 'Disponible', // Disponible, Prestado, En Mantenimiento
    cantidad: 5,
    ubicacion: 'Estante A-3 Taller de Electricidad'
  },
  {
    id: 'EQ-002',
    nombre: 'Cautín Regulable Weller WE1010',
    categoria: 'Electrónica',
    serial: 'WEL-WE10-5231',
    estado: 'Disponible',
    cantidad: 10,
    ubicacion: 'Estante A-4 Laboratorio IoT'
  },
  {
    id: 'EQ-003',
    nombre: 'Osciloscopio Digital Tektronix TBS1052B',
    categoria: 'Electrónica',
    serial: 'TEK-TBS-0042',
    estado: 'Prestado',
    cantidad: 2,
    ubicacion: 'Estante B-1 Laboratorio de Control'
  },
  {
    id: 'EQ-004',
    nombre: 'Kit de Destornilladores Stanley (8 piezas)',
    categoria: 'Herramientas',
    serial: 'STY-DK8-1204',
    estado: 'En Mantenimiento',
    cantidad: 8,
    ubicacion: 'Caja de Herramientas 5'
  },
  {
    id: 'EQ-005',
    nombre: 'Laptop Dell Inspiron 15 (Instructor)',
    categoria: 'Sistemas',
    serial: 'DLL-INS-9988',
    estado: 'Disponible',
    cantidad: 12,
    ubicacion: 'Armario Sistemas - Aula 402'
  }
];

const PRESTAMOS_INICIALES = [
  {
    id: 'PR-1001',
    equipoId: 'EQ-003',
    equipoNombre: 'Osciloscopio Digital Tektronix TBS1052B',
    solicitante: 'Carlos Mario Gómez Ortiz',
    documento: '1024567890',
    fechaPrestamo: '2026-06-01',
    fechaDevolucion: '2026-06-06',
    estado: 'Activo' // Activo, Devuelto, Vencido
  }
];

// ============================================================================
// COMPONENTE DE ICONOS SVG VECTORIALES
// ============================================================================
// Renderiza iconos vectoriales de forma limpia y responsiva sin librerías pesadas.
function Icon({ name, size = 20, className = "" }) {
  const icons = {
    dashboard: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
    ),
    equipment: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    ),
    loans: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    ),
    sun: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m12.022 11.314l-.707.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
    ),
    moon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    ),
    edit: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    ),
    trash: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    ),
    plus: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    ),
    search: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    ),
    close: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    ),
    return: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
    ),
    info: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
    warning: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    ),
    menu: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    )
  };

  return (
    <svg
      className={`svg-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {icons[name] || null}
    </svg>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL APP
// ============================================================================
function App() {
  // --- Estados de Datos persistidos ---
  const [equipos, setEquipos] = useState(() => {
    const saved = localStorage.getItem('sena_equipos');
    return saved ? JSON.parse(saved) : EQUIPOS_INICIALES;
  });

  const [prestamos, setPrestamos] = useState(() => {
    const saved = localStorage.getItem('sena_prestamos');
    return saved ? JSON.parse(saved) : PRESTAMOS_INICIALES;
  });

  // --- Estados de Configuración / UI ---
  const [activeView, setActiveView] = useState('dashboard');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('sena_theme') || 'light';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // --- Estados de Búsqueda y Filtros ---
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');

  // --- Estados para Modales CRUD ---
  const [isEquipModalOpen, setIsEquipModalOpen] = useState(false);
  const [equipEditingData, setEquipEditingData] = useState(null); // null significa "Crear", objeto significa "Editar"
  
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [loanEditingData, setLoanEditingData] = useState(null); // null significa "Crear", objeto significa "Editar"

  // --- Formulario de Equipo ---
  const [equipForm, setEquipForm] = useState({
    nombre: '',
    categoria: 'Electrónica',
    serial: '',
    estado: 'Disponible',
    cantidad: 1,
    ubicacion: ''
  });

  // --- Formulario de Préstamo ---
  const [loanForm, setLoanForm] = useState({
    equipoId: '',
    solicitante: '',
    documento: '',
    fechaDevolucion: ''
  });

  // --- Efecto: Guardar en LocalStorage al cambiar estados ---
  useEffect(() => {
    localStorage.setItem('sena_equipos', JSON.stringify(equipos));
  }, [equipos]);

  useEffect(() => {
    localStorage.setItem('sena_prestamos', JSON.stringify(prestamos));
  }, [prestamos]);

  useEffect(() => {
    localStorage.setItem('sena_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // --- Función auxiliar para emitir Toasts de notificación ---
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4000);
  };

  // ============================================================================
  // OPERACIONES CRUD: MÓDULO EQUIPOS
  // ============================================================================
  
  // Abre el modal para agregar equipo
  const handleOpenAddEquip = () => {
    setEquipEditingData(null);
    setEquipForm({
      nombre: '',
      categoria: 'Electrónica',
      serial: '',
      estado: 'Disponible',
      cantidad: 1,
      ubicacion: ''
    });
    setIsEquipModalOpen(true);
  };

  // Abre el modal para editar equipo
  const handleOpenEditEquip = (eq) => {
    setEquipEditingData(eq);
    setEquipForm({ ...eq });
    setIsEquipModalOpen(true);
  };

  // Guarda la información del equipo (Creación o Edición)
  const handleSaveEquip = (e) => {
    e.preventDefault();
    
    // Validaciones básicas de campos
    if (!equipForm.nombre.trim() || !equipForm.serial.trim() || !equipForm.ubicacion.trim()) {
      showToast('Por favor, completa todos los campos del equipo.', 'warning');
      return;
    }

    if (equipEditingData) {
      // Editar
      setEquipos((prev) =>
        prev.map((item) => (item.id === equipEditingData.id ? { ...equipForm } : item))
      );
      // Sincronizar el nombre del equipo en los préstamos existentes para mantener coherencia
      setPrestamos((prev) =>
        prev.map((p) => (p.equipoId === equipEditingData.id ? { ...p, equipoNombre: equipForm.nombre } : p))
      );
      showToast('Equipo actualizado con éxito.');
    } else {
      // Validar serial único
      const serialExists = equipos.some(item => item.serial.toLowerCase() === equipForm.serial.trim().toLowerCase());
      if (serialExists) {
        showToast('Ya existe un equipo con ese mismo número de serial.', 'danger');
        return;
      }

      // Crear
      const newEquip = {
        ...equipForm,
        id: `EQ-${Math.floor(100 + Math.random() * 900)}`, // Genera un ID corto simulado
        serial: equipForm.serial.trim()
      };
      setEquipos((prev) => [newEquip, ...prev]);
      showToast('Equipo registrado exitosamente en el inventario.');
    }

    setIsEquipModalOpen(false);
  };

  // Elimina un equipo si no tiene préstamos activos
  const handleDeleteEquip = (id) => {
    // Comprobar si tiene préstamos activos asociados
    const hasActiveLoans = prestamos.some(p => p.equipoId === id && p.estado === 'Activo');
    if (hasActiveLoans) {
      showToast('No se puede eliminar el equipo. Tiene préstamos activos pendientes de devolución.', 'danger');
      return;
    }

    if (window.confirm('¿Está seguro de que desea eliminar este equipo del inventario?')) {
      setEquipos((prev) => prev.filter((item) => item.id !== id));
      // Limpiar préstamos asociados para evitar registros huérfanos
      setPrestamos((prev) => prev.filter((p) => p.equipoId !== id));
      showToast('Equipo eliminado del inventario.');
    }
  };

  // ============================================================================
  // OPERACIONES CRUD: MÓDULO PRÉSTAMOS
  // ============================================================================

  // Abre el modal para registrar préstamo
  const handleOpenAddLoan = () => {
    setLoanEditingData(null);
    // Seleccionar automáticamente el primer equipo disponible
    const primerDisponible = equipos.find(eq => eq.estado === 'Disponible');
    setLoanForm({
      equipoId: primerDisponible ? primerDisponible.id : '',
      solicitante: '',
      documento: '',
      fechaDevolucion: ''
    });
    setIsLoanModalOpen(true);
  };

  // Guarda el préstamo (Registrar préstamo nuevo)
  const handleSaveLoan = (e) => {
    e.preventDefault();

    if (!loanForm.equipoId || !loanForm.solicitante.trim() || !loanForm.documento.trim() || !loanForm.fechaDevolucion) {
      showToast('Completa todos los datos del formulario de préstamo.', 'warning');
      return;
    }

    // Validar formato numérico de documento
    if (!/^\d+$/.test(loanForm.documento.trim())) {
      showToast('El documento de identidad debe ser únicamente numérico.', 'warning');
      return;
    }

    // Validar fecha de entrega futura
    const hoy = new Date().toISOString().split('T')[0];
    if (loanForm.fechaDevolucion < hoy) {
      showToast('La fecha de devolución estimada debe ser posterior a la fecha actual.', 'warning');
      return;
    }

    const equipoSeleccionado = equipos.find(eq => eq.id === loanForm.equipoId);
    if (!equipoSeleccionado || equipoSeleccionado.estado !== 'Disponible') {
      showToast('El equipo seleccionado ya no está disponible para préstamo.', 'danger');
      return;
    }

    // Crear Préstamo
    const nuevoPrestamo = {
      id: `PR-${Math.floor(1000 + Math.random() * 9000)}`,
      equipoId: loanForm.equipoId,
      equipoNombre: equipoSeleccionado.nombre,
      solicitante: loanForm.solicitante.trim(),
      documento: loanForm.documento.trim(),
      fechaPrestamo: hoy,
      fechaDevolucion: loanForm.fechaDevolucion,
      estado: 'Activo'
    };

    // Actualizar estado del equipo a "Prestado"
    setEquipos(prev =>
      prev.map(eq => eq.id === loanForm.equipoId ? { ...eq, estado: 'Prestado' } : eq)
    );

    setPrestamos(prev => [nuevoPrestamo, ...prev]);
    showToast('Préstamo registrado. El estado del equipo ahora es "Prestado".');
    setIsLoanModalOpen(false);
  };

  // Devuelve un equipo prestado (Libera el equipo)
  const handleReturnLoan = (prestamo) => {
    if (window.confirm(`¿Confirmar devolución del equipo "${prestamo.equipoNombre}" prestado a ${prestamo.solicitante}?`)) {
      // Cambiar estado del préstamo a "Devuelto"
      setPrestamos(prev =>
        prev.map(p => p.id === prestamo.id ? { ...p, estado: 'Devuelto' } : p)
      );

      // Cambiar estado del equipo asociado a "Disponible"
      setEquipos(prev =>
        prev.map(eq => eq.id === prestamo.equipoId ? { ...eq, estado: 'Disponible' } : eq)
      );

      showToast('Equipo devuelto con éxito al inventario.');
    }
  };

  // Elimina un registro de préstamo
  const handleDeleteLoan = (p) => {
    if (window.confirm('¿Está seguro de que desea eliminar el registro de este préstamo?')) {
      // Si el préstamo estaba activo, debemos liberar el equipo primero
      if (p.estado === 'Activo') {
        setEquipos(prev =>
          prev.map(eq => eq.id === p.equipoId ? { ...eq, estado: 'Disponible' } : eq)
        );
      }
      setPrestamos(prev => prev.filter(item => item.id !== p.id));
      showToast('Registro de préstamo eliminado del historial.');
    }
  };

  // ============================================================================
  // CÁLCULOS PARA EL TABLERO DE CONTROL (DASHBOARD)
  // ============================================================================
  const totalEquipos = equipos.length;
  const equiposPrestados = equipos.filter(eq => eq.estado === 'Prestado').length;
  const prestamosActivos = prestamos.filter(p => p.estado === 'Activo').length;
  const equiposMantenimiento = equipos.filter(eq => eq.estado === 'En Mantenimiento').length;

  // Filtrado de búsquedas
  const filteredEquipos = equipos.filter(eq => {
    const matchesSearch = eq.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          eq.serial.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          eq.categoria.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === 'Todos') return matchesSearch;
    return matchesSearch && eq.estado === statusFilter;
  });

  const filteredPrestamos = prestamos.filter(p => {
    const matchesSearch = p.solicitante.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.equipoNombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.documento.includes(searchQuery);

    if (statusFilter === 'Todos') return matchesSearch;
    return matchesSearch && p.estado === statusFilter;
  });

  // Limpiar filtros al cambiar de pestaña
  const handleNavClick = (view) => {
    setActiveView(view);
    setSearchQuery('');
    setStatusFilter('Todos');
    setSidebarOpen(false); // Cierra sidebar en móvil
  };

  return (
    <div className="app-container">
      {/* Botón de Menú Móvil */}
      <button className="mobile-nav-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        <Icon name="menu" size={24} />
      </button>

      {/* ============================================================================
          MENÚ LATERAL (SIDEBAR)
          ============================================================================ */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-icon">T</div>
          <div className="logo-text">SENA ToolFlow</div>
        </div>

        <nav className="sidebar-nav">
          <div
            className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavClick('dashboard')}
          >
            <Icon name="dashboard" />
            Tablero General
          </div>
          <div
            className={`nav-item ${activeView === 'equipos' ? 'active' : ''}`}
            onClick={() => handleNavClick('equipos')}
          >
            <Icon name="equipment" />
            Módulo Equipos
          </div>
          <div
            className={`nav-item ${activeView === 'prestamos' ? 'active' : ''}`}
            onClick={() => handleNavClick('prestamos')}
          >
            <Icon name="loans" />
            Módulo Préstamos
          </div>
        </nav>

        <div className="sidebar-footer">
          <span className="sena-tag">ADSO 2026</span>
          <p>© 2026 SENA Taller</p>
          <p style={{ fontSize: '0.75rem', color: '#475569' }}>Codificación Funcional en React</p>
        </div>
      </aside>

      {/* ============================================================================
          CONTENIDO PRINCIPAL
          ============================================================================ */}
      <main className="main-content">
        
        {/* ENCABEZADO SUPERIOR */}
        <header className="header-container">
          <div className="header-title-section">
            <h1>
              {activeView === 'dashboard' && 'Tablero de Control'}
              {activeView === 'equipos' && 'Inventario de Equipos'}
              {activeView === 'prestamos' && 'Control de Préstamos'}
            </h1>
            <p>
              {activeView === 'dashboard' && 'Estadísticas generales y accesos rápidos'}
              {activeView === 'equipos' && 'Gestión y codificación del inventario de herramientas'}
              {activeView === 'prestamos' && 'Administración y registro de solicitudes de equipos'}
            </p>
          </div>

          <div className="header-actions">
            {/* Toggle de Modo Oscuro / Claro */}
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title="Cambiar tema de color"
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} />
            </button>

            {/* Widget del Almacenista / Instructor */}
            <div className="profile-widget">
              <div className="avatar">DB</div>
              <div className="profile-info">
                <span className="profile-name">Daniel Baron</span>
                <span className="profile-role">Instructor Almacén</span>
              </div>
            </div>
          </div>
        </header>

        {/* ============================================================================
            VISTA 1: TABLERO GENERAL (DASHBOARD)
            ============================================================================ */}
        {activeView === 'dashboard' && (
          <div className="fade-in">
            {/* Tarjetas KPI */}
            <div className="dashboard-grid">
              <div className="kpi-card">
                <div className="kpi-icon primary">
                  <Icon name="equipment" size={28} />
                </div>
                <div className="kpi-details">
                  <span className="kpi-value">{totalEquipos}</span>
                  <span className="kpi-label">Total Equipos</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon warning">
                  <Icon name="loans" size={28} />
                </div>
                <div className="kpi-details">
                  <span className="kpi-value">{prestamosActivos}</span>
                  <span className="kpi-label">Préstamos Activos</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon accent">
                  <Icon name="equipment" size={28} style={{ opacity: 0.8 }} />
                </div>
                <div className="kpi-details">
                  <span className="kpi-value">{equiposPrestados}</span>
                  <span className="kpi-label">Equipos Prestados</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon danger">
                  <Icon name="warning" size={28} />
                </div>
                <div className="kpi-details">
                  <span className="kpi-value">{equiposMantenimiento}</span>
                  <span className="kpi-label">En Mantenimiento</span>
                </div>
              </div>
            </div>

            {/* Sección de Accesos Rápidos y Registro de Actividad */}
            <div className="dashboard-sections">
              
              {/* ACCESOS RÁPIDOS */}
              <div className="section-card">
                <h2>Accesos Rápidos del Sistema</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Realiza las acciones operativas más comunes de forma directa.
                </p>
                <div className="quick-actions-list">
                  <button className="btn-quick" onClick={handleOpenAddEquip}>
                    <Icon name="plus" size={24} style={{ color: 'var(--primary)' }} />
                    <span>Agregar Equipo</span>
                  </button>
                  <button className="btn-quick" onClick={handleOpenAddLoan}>
                    <Icon name="loans" size={24} style={{ color: 'var(--accent)' }} />
                    <span>Registrar Préstamo</span>
                  </button>
                  <button className="btn-quick" onClick={() => handleNavClick('equipos')}>
                    <Icon name="equipment" size={24} style={{ color: 'var(--warning)' }} />
                    <span>Ver Inventario</span>
                  </button>
                  <button className="btn-quick" onClick={() => handleNavClick('prestamos')}>
                    <Icon name="return" size={24} style={{ color: 'var(--primary)' }} />
                    <span>Historial Préstamos</span>
                  </button>
                </div>
              </div>

              {/* ACTIVIDAD RECIENTE */}
              <div className="section-card">
                <h2>Actividad Reciente</h2>
                <div className="activity-list">
                  {prestamos.slice(0, 4).map((p, idx) => (
                    <div className="activity-item" key={p.id || idx}>
                      <div className={`activity-badge ${p.estado === 'Activo' ? 'warning' : 'success'}`} />
                      <div className="activity-text">
                        <strong>{p.solicitante}</strong> {p.estado === 'Activo' ? 'solicitó préstamo de' : 'devolvió el equipo'}{' '}
                        <em>{p.equipoNombre}</em>.
                      </div>
                      <span className="activity-time">{p.fechaPrestamo}</span>
                    </div>
                  ))}
                  {prestamos.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-light)', padding: '1rem 0' }}>
                      No hay transacciones registradas recientemente.
                    </p>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ============================================================================
            VISTA 2: CRUD DE EQUIPOS
            ============================================================================ */}
        {activeView === 'equipos' && (
          <div className="fade-in">
            {/* Barra de Filtro y Búsqueda */}
            <div className="table-header-bar">
              <div className="search-filter-group">
                <div className="search-input-wrapper">
                  <Icon name="search" size={18} />
                  <input
                    type="text"
                    className="input-search"
                    placeholder="Buscar por equipo, serial o categoría..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <select
                  className="select-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="Todos">Todos los Estados</option>
                  <option value="Disponible">Disponible</option>
                  <option value="Prestado">Prestado</option>
                  <option value="En Mantenimiento">En Mantenimiento</option>
                </select>
              </div>

              <button className="btn-primary" onClick={handleOpenAddEquip}>
                <Icon name="plus" size={16} />
                Registrar Equipo
              </button>
            </div>

            {/* Tabla de Equipos */}
            <div className="table-responsive-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Código ID</th>
                    <th>Nombre del Equipo</th>
                    <th>Categoría</th>
                    <th>Serial / Placa</th>
                    <th>Ubicación Física</th>
                    <th>Estado</th>
                    <th>Stock</th>
                    <th style={{ textAlign: 'center' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEquipos.map((eq) => (
                    <tr key={eq.id}>
                      <td style={{ fontWeight: 600 }}>{eq.id}</td>
                      <td style={{ fontWeight: 500 }}>{eq.nombre}</td>
                      <td>{eq.categoria}</td>
                      <td><code>{eq.serial}</code></td>
                      <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{eq.ubicacion}</td>
                      <td>
                        <span
                          className={`badge ${
                            eq.estado === 'Disponible'
                              ? 'green'
                              : eq.estado === 'Prestado'
                              ? 'blue'
                              : 'red'
                          }`}
                        >
                          {eq.estado}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{eq.cantidad}</td>
                      <td>
                        <div className="action-buttons-group" style={{ justifyContent: 'center' }}>
                          <button
                            className="btn-icon-action edit"
                            onClick={() => handleOpenEditEquip(eq)}
                            title="Editar Equipo"
                          >
                            <Icon name="edit" size={14} />
                          </button>
                          <button
                            className="btn-icon-action delete"
                            onClick={() => handleDeleteEquip(eq.id)}
                            title="Eliminar Equipo"
                          >
                            <Icon name="trash" size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                  {filteredEquipos.length === 0 && (
                    <tr>
                      <td colSpan="8">
                        <div className="empty-table-state">
                          <Icon name="warning" size={36} />
                          <h3>No se encontraron equipos</h3>
                          <p>Intenta cambiar el criterio de búsqueda o el filtro de estado.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ============================================================================
            VISTA 3: CRUD DE PRÉSTAMOS
            ============================================================================ */}
        {activeView === 'prestamos' && (
          <div className="fade-in">
            {/* Barra de Filtro y Búsqueda */}
            <div className="table-header-bar">
              <div className="search-filter-group">
                <div className="search-input-wrapper">
                  <Icon name="search" size={18} />
                  <input
                    type="text"
                    className="input-search"
                    placeholder="Buscar por solicitante, equipo o documento..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <select
                  className="select-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="Todos">Todos los Préstamos</option>
                  <option value="Activo">Activos (En uso)</option>
                  <option value="Devuelto">Devueltos</option>
                </select>
              </div>

              <button className="btn-primary" onClick={handleOpenAddLoan}>
                <Icon name="plus" size={16} />
                Registrar Préstamo
              </button>
            </div>

            {/* Tabla de Préstamos */}
            <div className="table-responsive-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Nro. Ticket</th>
                    <th>Equipo Relacionado</th>
                    <th>Aprendiz / Instructor</th>
                    <th>Identificación</th>
                    <th>Fecha Préstamo</th>
                    <th>Devolución Estimada</th>
                    <th>Estado Préstamo</th>
                    <th style={{ textAlign: 'center' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrestamos.map((p) => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 600 }}>{p.id}</td>
                      <td style={{ fontWeight: 500 }}>{p.equipoNombre}</td>
                      <td>{p.solicitante}</td>
                      <td>{p.documento}</td>
                      <td>{p.fechaPrestamo}</td>
                      <td>{p.fechaDevolucion}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.estado === 'Activo' ? 'orange' : 'green'
                          }`}
                        >
                          {p.estado === 'Activo' ? 'Activo (En Uso)' : 'Devuelto'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons-group" style={{ justifyContent: 'center' }}>
                          {p.estado === 'Activo' && (
                            <button
                              className="btn-icon-action return"
                              onClick={() => handleReturnLoan(p)}
                              title="Registrar Devolución"
                            >
                              <Icon name="return" size={14} />
                            </button>
                          )}
                          <button
                            className="btn-icon-action delete"
                            onClick={() => handleDeleteLoan(p)}
                            title="Eliminar Registro"
                          >
                            <Icon name="trash" size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                  {filteredPrestamos.length === 0 && (
                    <tr>
                      <td colSpan="8">
                        <div className="empty-table-state">
                          <Icon name="warning" size={36} />
                          <h3>No se encontraron préstamos</h3>
                          <p>Intenta cambiar los términos de búsqueda o filtros.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* ============================================================================
          MODAL 1: REGISTRO / EDICIÓN DE EQUIPOS
          ============================================================================ */}
      {isEquipModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">
                {equipEditingData ? 'Modificar Datos de Equipo' : 'Registrar Nuevo Equipo'}
              </h3>
              <button className="btn-close-modal" onClick={() => setIsEquipModalOpen(false)}>
                <Icon name="close" size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSaveEquip}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nombre del Equipo / Herramienta</label>
                  <input
                    type="text"
                    className="input-control"
                    placeholder="Ej. Taladro Percutor Inalámbrico Makita"
                    value={equipForm.nombre}
                    onChange={(e) => setEquipForm({ ...equipForm, nombre: e.target.value })}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Categoría</label>
                    <select
                      className="input-control"
                      value={equipForm.categoria}
                      onChange={(e) => setEquipForm({ ...equipForm, categoria: e.target.value })}
                    >
                      <option value="Electrónica">Electrónica</option>
                      <option value="Herramientas">Herramientas</option>
                      <option value="Sistemas">Sistemas</option>
                      <option value="Mecánica">Mecánica</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Serial o Código Único</label>
                    <input
                      type="text"
                      className="input-control"
                      placeholder="Ej. MKT-8902-X"
                      value={equipForm.serial}
                      onChange={(e) => setEquipForm({ ...equipForm, serial: e.target.value })}
                      disabled={!!equipEditingData} // Evitar cambiar serial en edición
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Estado Inicial</label>
                    <select
                      className="input-control"
                      value={equipForm.estado}
                      onChange={(e) => setEquipForm({ ...equipForm, estado: e.target.value })}
                    >
                      <option value="Disponible">Disponible</option>
                      <option value="Prestado">Prestado</option>
                      <option value="En Mantenimiento">En Mantenimiento</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Cantidad (Stock)</label>
                    <input
                      type="number"
                      className="input-control"
                      min="1"
                      value={equipForm.cantidad}
                      onChange={(e) => setEquipForm({ ...equipForm, cantidad: parseInt(e.target.value) || 1 })}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Ubicación Física en Taller</label>
                  <input
                    type="text"
                    className="input-control"
                    placeholder="Ej. Armario Metálico 2, Cajón B"
                    value={equipForm.ubicacion}
                    onChange={(e) => setEquipForm({ ...equipForm, ubicacion: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsEquipModalOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 2: REGISTRO DE PRÉSTAMOS
          ============================================================================ */}
      {isLoanModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Registrar Préstamo de Equipo</h3>
              <button className="btn-close-modal" onClick={() => setIsLoanModalOpen(false)}>
                <Icon name="close" size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSaveLoan}>
              <div className="modal-body">
                
                <div className="form-group">
                  <label>Seleccionar Equipo Disponible</label>
                  <select
                    className="input-control"
                    value={loanForm.equipoId}
                    onChange={(e) => setLoanForm({ ...loanForm, equipoId: e.target.value })}
                    required
                  >
                    <option value="" disabled>Seleccione un equipo del inventario...</option>
                    {equipos
                      .filter(eq => eq.estado === 'Disponible')
                      .map(eq => (
                        <option key={eq.id} value={eq.id}>
                          {eq.nombre} (ID: {eq.id} - Serial: {eq.serial})
                        </option>
                      ))}
                  </select>
                  {equipos.filter(eq => eq.estado === 'Disponible').length === 0 && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--danger)', marginTop: '0.2rem' }}>
                      ⚠️ No hay herramientas disponibles en este momento.
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label>Nombre Completo del Solicitante</label>
                  <input
                    type="text"
                    className="input-control"
                    placeholder="Ej. Carlos Mario Gómez Ortiz"
                    value={loanForm.solicitante}
                    onChange={(e) => setLoanForm({ ...loanForm, solicitante: e.target.value })}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Documento de Identidad (C.C. / T.I.)</label>
                    <input
                      type="text"
                      className="input-control"
                      placeholder="Solo números"
                      value={loanForm.documento}
                      onChange={(e) => setLoanForm({ ...loanForm, documento: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Fecha Estimada de Devolución</label>
                    <input
                      type="date"
                      className="input-control"
                      value={loanForm.fechaDevolucion}
                      onChange={(e) => setLoanForm({ ...loanForm, fechaDevolucion: e.target.value })}
                      required
                    />
                  </div>
                </div>

              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setIsLoanModalOpen(false)}>
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={equipos.filter(eq => eq.estado === 'Disponible').length === 0}
                >
                  Confirmar Préstamo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================================
          SISTEMA DE NOTIFICACIONES FLOTANTES (TOASTS)
          ============================================================================ */}
      <div className="notifications-container">
        {notifications.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <Icon
              name={toast.type === 'success' ? 'info' : toast.type === 'danger' ? 'warning' : 'info'}
              size={18}
              style={{ flexShrink: 0, marginTop: '0.1rem' }}
            />
            <div className="toast-message">{toast.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
