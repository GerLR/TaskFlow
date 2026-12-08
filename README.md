# TaskFlow - Sistema de Gestión de Tareas

**Estudiante:** Gerardo Lauro Romero  
**Carrera:** Tecnicatura Superior en Desarrollo Web y Aplicaciones Digitales (ISPC)  
**Instancia:** Examen Final Regular — Módulo Programador Web

Aplicación web full-stack para listar y registrar tareas, desarrollada con **Django REST Framework**, **MySQL** y **Angular**.

## Tecnologías utilizadas

- **Base de datos:** MySQL 8.0
- **Backend:** Python 3.14, Django 5.2 LTS, Django REST Framework, django-cors-headers, python-dotenv
- **Frontend:** Angular 21

## Errores identificados y corregidos

### Backend (`backend/tareas/`)

- `models.py`: renombrado de `Tareas` a `Tarea` (para coincidir con imports y generar la tabla `tareas_tarea`), corrección de `max_lenght` a `max_length` y corrección de indentación.
- `serializers.py`: corrección del campo `completado` a `completada` y ajuste de indentación.
- `views.py`: agregado de `many=True` en `TareaSerializer(tareas, many=True)` para serializar listas (`QuerySet`) y corrección de indentación.
- `taskflow/urls.py` y `settings.py`: conexión de `tareas.urls` bajo `/api/`, configuración de CORS para `http://localhost:4200` y lectura de credenciales de MySQL desde `.env`.

### Frontend (`frontend/src/app/`)

- `app.config.ts`: registro de `provideHttpClient()` para habilitar `HttpClient`.
- `tarea.service.ts`: corrección de `apiUrl` a `this.apiUrl` en `getTareas()` y `crearTarea()`.
- `tarea-list.component.ts` y `.html`: corrección de `this.tarea` a `tareas`, actualización del template al control de flujo `@for`/`@if`/`@empty` e incorporación del formulario de alta con `FormsModule`.

## Cómo ejecutar el proyecto

### 1. Base de datos (MySQL)

Crear la base de datos ejecutando el bloque `CREATE DATABASE` de `database/datos_ejemplo.sql`.

### 2. Backend (Django)

```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Copiar `backend/.env.example` como `backend/.env` y completar las credenciales locales de MySQL. Luego ejecutar:

```bash
python manage.py migrate
python manage.py runserver
```

Opcionalmente, cargar los 3 registros iniciales ejecutando los `INSERT` de `database/datos_ejemplo.sql`.
La API queda disponible en `http://localhost:8000/api/tareas/`.

### 3. Frontend (Angular)

En otra terminal:

```bash
cd frontend
npm install
ng serve
```

Abrir `http://localhost:4200/` en el navegador.

---

## Gestión del Proyecto (Desarrollo de Software)

Para estructurar la gestión de un proyecto como **TaskFlow** dentro de un entorno profesional, se propone un enfoque **ágil, iterativo e incremental (Scrum)** apoyado en un tablero Kanban, ya que permite entregar valor temprano, reducir riesgos técnicos y adaptarse a cambios de requerimientos.

### 1. Inicio y Relevamiento de Requerimientos

- **Definición del alcance:** acordar con el cliente (TaskFlow) los requerimientos funcionales y no funcionales.
- **Product Backlog:** traducir las necesidades en **Historias de Usuario** priorizadas con **criterios de aceptación** medibles.
  - _Ejemplo:_ "Como usuario, quiero registrar una tarea con título y descripción para llevar control de mis pendientes."

### 2. Roles y Organización del Equipo

- **Product Owner:** representa al negocio (TaskFlow), gestiona y prioriza el Product Backlog y valida los entregables.
- **Scrum Master:** facilita el proceso ágil, asegura el cumplimiento de las ceremonias y remueve impedimentos.
- **Equipo de Desarrollo (multidisciplinario):** encargado de Base de Datos, Backend (Django DRF), Frontend (Angular) y pruebas de calidad (QA).

### 3. Planificación en Sprints y Ceremonias

- División del trabajo en **Sprints cortos** (1 a 2 semanas) con incrementos funcionales probados:
  - _Sprint 1:_ infraestructura, modelo de datos MySQL y API REST operativa.
  - _Sprint 2:_ interfaz Angular integrada a la API, validaciones y documentación de entrega.
- **Ceremonias de seguimiento:**
  - _Sprint Planning:_ selección y estimación de historias del Sprint.
  - _Daily Scrum:_ reunión breve diaria para coordinar avance y detectar bloqueos.
  - _Sprint Review:_ demostración del incremento funcional al cliente.
  - _Sprint Retrospective:_ evaluación interna del equipo para mejorar el proceso.
- **Seguimiento visual:** tablero Kanban (Trello, Jira o GitHub Projects) con estados _Pendiente → En progreso → En revisión/QA → Terminado_.

### 4. Gestión de la Configuración, Calidad y Riesgos

- **Control de versiones (GitFlow):** separación en ramas `main` (producción), `develop` (integración) y `feature/*` por funcionalidad, con revisión de código (_Code Review_) mediante Pull Requests antes de integrar.
- **Definition of Done (DoD):** una historia solo se considera terminada cuando el código fue revisado, cumple los criterios de aceptación, pasó pruebas funcionales (endpoints `200`/`201`/`400` e integración con el frontend) y está documentado.
- **Gestión de riesgos básicos:** aislamiento de credenciales con variables de entorno (`.env`), fijación de versiones en `requirements.txt` / `package.json` para evitar fallos de compatibilidad entre entornos y backups/scripts reproducibles de la base de datos.

_(A escala individual, en este repositorio se aplicó esta estructura mediante entregas incrementales por módulo, ramas GitFlow, commits atómicos y Pull Requests hacia `develop` y `main`.)_
