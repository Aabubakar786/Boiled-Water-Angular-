import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background with wave effect -->
      <div class="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600">
        <div class="absolute inset-0 opacity-20">
          <svg class="absolute bottom-0 w-full h-64" viewBox="0 0 1440 320" fill="none">
            <path fill="currentColor" fill-opacity="0.3" 
                  d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,149.3C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z">
            </path>
          </svg>
        </div>
      </div>

      <!-- Water bottle illustration -->
      <div class="absolute right-10 top-1/2 transform -translate-y-1/2 opacity-30">
        <div class="w-96 h-96 relative">
          <!-- Water bottle SVG -->
          <svg class="w-full h-full text-white" fill="currentColor" viewBox="0 0 200 300">
            <path d="M70 50 Q70 40 80 40 L120 40 Q130 40 130 50 L130 60 Q140 60 140 70 L140 250 Q140 270 120 270 L80 270 Q60 270 60 250 L60 70 Q60 60 70 60 Z" 
                  fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
            <path d="M75 80 L125 80 L125 240 Q125 250 115 250 L85 250 Q75 250 75 240 Z" 
                  fill="rgba(135,206,235,0.6)"/>
            <!-- Water splash effect -->
            <circle cx="100" cy="120" r="8" fill="rgba(255,255,255,0.8)" opacity="0.7">
              <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.7;0.3;0.7" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="90" cy="140" r="6" fill="rgba(255,255,255,0.6)" opacity="0.5">
              <animate attributeName="r" values="6;10;6" dur="2.5s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.5;0.2;0.5" dur="2.5s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
      </div>

      <!-- Content -->
      <div class="relative z-10 container mx-auto px-4 text-center text-white">
        <div class="max-w-4xl mx-auto">
          <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Always Want <span class="text-cyan-300">Safe</span><br>
            and <span class="text-cyan-300">Good Water</span><br>
            for <span class="text-cyan-300">Healthy Life</span>
          </h1>
          
          <p class="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed">
            AquaBird redefines purity with every drop. Experience water that's as fresh as nature intended, crafted with care for your health and well-being.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button class="bg-cyan-400 hover:bg-cyan-500 text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Order Now!
            </button>
            <button class="border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-2">
              Discover
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Floating water drops animation -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-300 rounded-full opacity-60 animate-bounce" style="animation-delay: 0s;"></div>
        <div class="absolute top-1/3 right-1/3 w-3 h-3 bg-blue-300 rounded-full opacity-40 animate-bounce" style="animation-delay: 1s;"></div>
        <div class="absolute bottom-1/3 left-1/3 w-2 h-2 bg-cyan-400 rounded-full opacity-50 animate-bounce" style="animation-delay: 2s;"></div>
        <div class="absolute top-2/3 right-1/4 w-2 h-2 bg-blue-200 rounded-full opacity-60 animate-bounce" style="animation-delay: 1.5s;"></div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  `
})
export class HeroComponent {}
