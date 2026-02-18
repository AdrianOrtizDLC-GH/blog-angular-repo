import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Noticia {
  titulo: string;
  imagen: string;
  texto: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {

  noticias: Noticia[] = [
    {
      titulo: 'Angular 18 ya disponible',
      imagen: 'https://picsum.photos/400/200?1',
      texto: 'Angular sigue evolucionando con nuevas mejoras.',
      fecha: '2025-02-01'
    },
    {
      titulo: 'Componentes standalone',
      imagen: 'https://picsum.photos/400/200?2',
      texto: 'Los standalone components simplifican la arquitectura.',
      fecha: '2025-02-05'
    }
  ];

  nuevaNoticia: Noticia = {
    titulo: '',
    imagen: '',
    texto: '',
    fecha: ''
  };

  error: string = '';

  agregarNoticia() {

    if (
      !this.nuevaNoticia.titulo ||
      !this.nuevaNoticia.imagen ||
      !this.nuevaNoticia.texto ||
      !this.nuevaNoticia.fecha
    ) {
      this.error = "Todos los campos son obligatorios";
      return;
    }

    this.noticias.push({ ...this.nuevaNoticia });

    this.nuevaNoticia = {
      titulo: '',
      imagen: '',
      texto: '',
      fecha: ''
    };

    this.error = '';
  }
}
