import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @Output() randomProfile = new EventEmitter<void>();

  openRandomProfile() {
    this.randomProfile.emit();
  }
}
