CREATE DATABASE IF NOT EXISTS taskflow_db;

USE taskflow_db;

INSERT INTO tareas_tarea (titulo, descripcion, completada, fecha_creacion) VALUES
('Configurar entorno', 'Instalar Django y DRF', true, '2026-06-01'),
('Crear modelo Tarea', 'Definir campos y migrar', true, '2026-06-02'),
('Consumir API en Angular', 'Listar tareas en pantalla', false, '2026-06-03');