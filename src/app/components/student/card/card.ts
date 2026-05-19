import { Component, Input } from '@angular/core';
import { Profile } from '../profile/profile';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [Profile, CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() studentName: string = 'Juan Pérez';
  @Input() studentId: string = '123456789';
  @Input() studentCourse: string = 'DS';
  @Input() studentImage: string = 'https://ui-avatars.com/api/?name=Juan+Perez&background=2f3542&color=fff';

  isProfileOpen: boolean = false;

  openProfile() {
    this.isProfileOpen = true;
  }

  closeProfile() {
    this.isProfileOpen = false;
  }
}
