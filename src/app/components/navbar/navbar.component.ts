import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
      <div class="container mx-auto px-4 py-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span class="text-white font-bold">A</span>
            </div>
            <span class="text-2xl font-bold text-blue-600">AquaBird</span>
          </div>
          <div class="hidden md:flex items-center space-x-8">
            <a *ngFor="let item of navItems" 
               (click)="scrollToSection(item.id)"
               class="cursor-pointer transition-colors duration-300 font-medium text-gray-700 hover:text-blue-600">
              {{ item.label }}
            </a>
          </div>
          <button class="md:hidden p-2" (click)="toggleMobileMenu()">
            <span class="text-2xl">☰</span>
          </button>
        </div>
        <div class="md:hidden mt-4" [ngClass]="{'hidden': !mobileMenuOpen}">
          <div class="flex flex-col space-y-3 pb-4">
            <a *ngFor="let item of navItems" 
               (click)="scrollToSection(item.id); toggleMobileMenu()"
               class="cursor-pointer py-2 px-4 rounded transition-colors duration-300 text-gray-700 hover:text-blue-600">
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  private viewportScroller = inject(ViewportScroller);
  
  isScrolled = false;
  mobileMenuOpen = false;
  activeSection = 'home';

  navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'shop', label: 'Shop' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'team', label: 'Team' }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
    this.updateActiveSection();
  }

  scrollToSection(sectionId: string) {
    this.viewportScroller.scrollToAnchor(sectionId);
    this.activeSection = sectionId;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  private updateActiveSection() {
    const sections = this.navItems.map(item => item.id);
    const scrollPosition = window.pageYOffset + 100;

    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;
        
        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          this.activeSection = sectionId;
          break;
        }
      }
    }
  }
}
