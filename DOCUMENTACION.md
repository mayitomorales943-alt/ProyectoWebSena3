# DOCUMENTACIÓN DE ARTEFACTOS - SENA ToolFlow

Este documento contiene los artefactos del ciclo de vida del software requeridos para la construcción del sistema **SENA ToolFlow**, desarrollado bajo la tecnología **React.js**.

---

## 1. Contextualización del Proyecto

En los Centros de Formación del **SENA (Servicio Nacional de Aprendizaje)**, los talleres prácticos (de electricidad, computación, mecánica, etc.) disponen de gran variedad de herramientas y equipos tecnológicos de alto valor. Un problema recurrente es la pérdida de control sobre la disponibilidad de los equipos y quién los tiene prestados.

**SENA ToolFlow** soluciona esto mediante una aplicación web interactiva que integra dos módulos clave:
1. **Módulo CRUD de Inventario de Equipos**: Permite a los instructores o almacenistas gestionar la base de datos de herramientas y consumibles.
2. **Módulo CRUD de Registro de Préstamos**: Vincula dinámicamente un equipo disponible con un aprendiz o instructor solicitante, controlando de forma automatizada los estados de disponibilidad en tiempo real.

---

## 2. Diagrama de Clases (Arquitectura Lógica)

El siguiente diagrama en formato Mermaid ilustra la estructura de las entidades del sistema y su relación lógica (1 a muchos): un equipo puede estar registrado en múltiples préstamos a lo largo del tiempo, pero cada préstamo activo está asociado a un único equipo.

```mermaid
classDiagram
    class Equipo {
        +string id
        +string nombre
        +string categoria
        +string serial
        +string estado
        +int cantidad
        +string ubicacion
        +crear()
        +editar()
        +eliminar()
        +actualizarEstado(nuevoEstado)
    }

    class Prestamo {
        +string id
        +string equipoId
        +string equipoNombre
        +string solicitante
        +string documento
        +date fechaPrestamo
        +date fechaDevolucion
        +string estado
        +crear()
        +editar()
        +devolver()
        +eliminar()
    }

    Equipo "1" --o "*" Prestamo : se asocia a
```

---

## 3. Diagrama de Casos de Uso

Este diagrama describe las interacciones de los actores principales (el **Almacenista/Administrador** que gestiona el inventario, y el **Aprendiz/Instructor** que recibe el equipo).

```mermaid
flowchart TD
    subgraph Actores
        Admin[Almacenista / Administrador]
        Solicitante[Aprendiz / Instructor]
    end

    subgraph Sistema SENA ToolFlow
        UC1[Gestionar Inventario de Equipos CRUD]
        UC2[Registrar Solicitud de Préstamo]
        UC3[Registrar Devolución de Equipo]
        UC4[Consultar Disponibilidad de Herramientas]
        UC5[Ver KPIs y Estadísticas de Tablero]
    end

    Admin --> UC1
    Admin --> UC2
    Admin --> UC3
    Admin --> UC5

    Solicitante --> UC4
    Solicitante --> UC2
```

---

## 4. Historias de Usuario

Las historias de usuario guían el desarrollo de ambos módulos bajo el enfoque de desarrollo ágil:

### Historia de Usuario 1: Gestión de Inventario (Módulo Equipos)
* **Como:** Almacenista del centro de formación.
* **Quiero:** Registrar, consultar, actualizar y eliminar los equipos y herramientas del taller.
* **Para:** Mantener un inventario preciso, saber qué herramientas existen y en qué ubicación física se encuentran.
* **Criterios de Aceptación:**
  - El sistema no debe permitir registrar equipos con campos vacíos.
  - El serial o código del equipo debe ser único.
  - Cada equipo debe tener un estado inicial por defecto de "Disponible".

### Historia de Usuario 2: Control de Préstamos (Módulo Préstamos)
* **Como:** Almacenista o instructor encargado.
* **Quiero:** Registrar el préstamo de una herramienta disponible a un aprendiz u otro instructor, guardando sus datos personales y la fecha límite de devolución.
* **Para:** Evitar la pérdida de herramientas y saber exactamente quién tiene cada equipo y cuándo debe retornarlo.
* **Criterios de Aceptación:**
  - Al seleccionar un equipo para el préstamo, la lista desplegable debe mostrar únicamente aquellos cuyo estado sea "Disponible".
  - Al completar el préstamo, el estado del equipo seleccionado debe cambiar automáticamente a "Prestado".
  - Al marcar el préstamo como "Devuelto", el equipo debe volver a cambiar su estado a "Disponible".
  - La fecha estimada de devolución debe ser igual o posterior a la fecha actual de préstamo.

---

## 5. Informe Técnico y Plan de Trabajo

### Tecnologías Seleccionadas
* **React.js (v18+)**: Seleccionado por su arquitectura basada en componentes, que facilita la reutilización de código para formularios y tablas, y su virtual DOM que permite actualizaciones de estado sumamente rápidas e interactivas.
* **Vite**: Elegido como herramienta de construcción por su velocidad casi instantánea de recarga (HMR), lo que optimiza enormemente el tiempo de desarrollo en comparación con herramientas tradicionales como Create React App.
* **LocalStorage**: Se utiliza como mecanismo de persistencia de datos local en el navegador web del usuario. Esto permite simular una base de datos sin necesidad de configurar servidores de base de datos complejos en esta etapa del proyecto, asegurando que los cambios de los CRUD persistan al recargar la ventana.
* **CSS Vanilla (Custom Properties)**: Para un diseño visual a la medida, limpio, sin sobrecargar con librerías externas de CSS. Facilita la implementación de transiciones suaves, efectos de desenfoque de fondo (glassmorphism) y modo oscuro y claro de forma nativa.

### Fases de Ejecución del Plan de Trabajo
1. **Fase 1: Preparación del Entorno**: Inicialización del proyecto, limpieza de archivos por defecto y configuración del repositorio Git. (Completado)
2. **Fase 2: Estructuración y Estilos Globales**: Creación del sistema de diseño CSS en `src/index.css` (variables de color, fuentes, animaciones y clases utilitarias de flexbox/grid).
3. **Fase 3: Desarrollo de Lógica y Base de Datos**: Creación de las estructuras de datos iniciales en JavaScript y los hooks de React en `src/App.jsx` para la lectura y escritura en `localStorage`.
4. **Fase 4: Codificación de los Módulos CRUD**: Implementación de las vistas interactivas de Equipos y Préstamos con modales y alertas.
5. **Fase 5: Pruebas y Versionamiento**: Validación de flujos cruzados (Préstamo -> Cambio de estado de Equipo) y commit de cierre en el repositorio Git.
