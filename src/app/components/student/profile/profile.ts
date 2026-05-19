import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  @Input() name: string = 'Nombre Estudiante';
  @Input() idNumber: string = '0000000000';
  @Input() courseCode: string = 'DS';
  @Input() imageUrl: string = 'https://ui-avatars.com/api/?name=Student&background=2f3542&color=fff';
  @Input() isOpen: boolean = false;

  @Output() close = new EventEmitter<void>();

  get courseName(): string {
    const courses: Record<string, string> = {
      'DS': 'Desarrollo de Software',
      'MD': 'Marketing Digital',
      'DG': 'Diseño Gráfico',
      'SI': 'Sistemas Informáticos',
      'RD': 'Redes de Datos'
    };
    return courses[this.courseCode] || this.courseCode;
  }

  closePopup() {
    this.close.emit();
  }
}
