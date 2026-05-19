import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Card } from './components/student/card/card';
import { Profile } from './components/student/profile/profile';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Card, Profile, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Curse');

  students = [
    { name: 'Juan Pérez', id: '1001', course: 'DS', image: 'https://ui-avatars.com/api/?name=Juan+Perez&background=2f3542&color=fff' },
    { name: 'Ana Gómez', id: '1002', course: 'MD', image: 'https://ui-avatars.com/api/?name=Ana+Gomez&background=2f3542&color=fff' },
    { name: 'Carlos Ruiz', id: '1003', course: 'DG', image: 'https://ui-avatars.com/api/?name=Carlos+Ruiz&background=2f3542&color=fff' },
    { name: 'María López', id: '1004', course: 'SI', image: 'https://ui-avatars.com/api/?name=Maria+Lopez&background=2f3542&color=fff' }
  ];

  randomStudent: any = null;
  isRandomProfileOpen = false;

  openRandomProfile() {
    const randomIndex = Math.floor(Math.random() * this.students.length);
    this.randomStudent = this.students[randomIndex];
    this.isRandomProfileOpen = true;
  }

  closeRandomProfile() {
    this.isRandomProfileOpen = false;
  }
}
