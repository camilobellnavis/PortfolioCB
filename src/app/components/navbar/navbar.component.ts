import { Component, HostListener } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  imports: [NgClass, NgStyle]
})
export class NavbarComponent {
isFloating = false;

  @HostListener('window:scroll')
  onScroll() {
    this.isFloating = window.scrollY > 20; // ajusta el umbral
  }
}
