import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareaService } from '../tarea.service';

@Component({
  selector: 'app-tarea-list',
  imports: [FormsModule],
  templateUrl: './tarea-list.component.html',
  styleUrl: './tarea-list.component.css',
})
export class TareaListComponent implements OnInit {
  tareas = signal<any[]>([]);
  error = signal('');

  titulo = '';
  descripcion = '';
  completada = false;

  constructor(private tareaService: TareaService) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas(): void {
    this.tareaService.getTareas().subscribe({
      next: (data) => {
        this.tareas.set(data);
        this.error.set('');
      },
      error: () => {
        this.error.set('No se pudieron cargar las tareas.');
      },
    });
  }

  agregarTarea(): void {
    if (!this.titulo.trim()) {
      this.error.set('El título es obligatorio.');
      return;
    }

    const nuevaTarea = {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
      completada: this.completada,
    };

    this.tareaService.crearTarea(nuevaTarea).subscribe({
      next: () => {
        this.titulo = '';
        this.descripcion = '';
        this.completada = false;
        this.cargarTareas();
      },
      error: () => {
        this.error.set('No se pudo registrar la tarea.');
      },
    });
  }
}
