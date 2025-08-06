import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span class="text-blue-600">Pure Water</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Understanding the science behind pure, healthy water and why it matters for your well-being
          </p>
        </div>

        <!-- Water Purification Process -->
        <div class="mb-20">
          <h3 class="text-3xl font-bold text-center text-gray-800 mb-12">Our Purification Process</h3>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <!-- Step 1 -->
            <div class="text-center">
              <div class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                </svg>
              </div>
              <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">1</div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">Pre-Filtration</h4>
              <p class="text-gray-600">Removes large particles, sediment, and visible impurities from the source water</p>
            </div>

            <!-- Step 2 -->
            <div class="text-center">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div class="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">2</div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">Carbon Filtration</h4>
              <p class="text-gray-600">Activated carbon removes chlorine, chemicals, and improves taste and odor</p>
            </div>

            <!-- Step 3 -->
            <div class="text-center">
              <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <div class="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">3</div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">UV Sterilization</h4>
              <p class="text-gray-600">UV light eliminates bacteria, viruses, and other harmful microorganisms</p>
            </div>

            <!-- Step 4 -->
            <div class="text-center">
              <div class="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-10 h-10 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                </svg>
              </div>
              <div class="w-8 h-8 bg-cyan-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">4</div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">Mineral Addition</h4>
              <p class="text-gray-600">Essential minerals are added back for optimal health and great taste</p>
            </div>
          </div>
        </div>

        <!-- Water Benefits -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 class="text-3xl font-bold text-gray-800 mb-6">Why Pure Water Matters</h3>
            <div class="space-y-6">
              <div class="flex items-start">
                <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-800 mb-2">Optimal Hydration</h4>
                  <p class="text-gray-600">Pure water is absorbed more efficiently by your body, ensuring better hydration and cellular function.</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-800 mb-2">Enhanced Energy</h4>
                  <p class="text-gray-600">Clean water supports better metabolism and energy production, helping you feel more vibrant throughout the day.</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                  </svg>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-800 mb-2">Improved Immunity</h4>
                  <p class="text-gray-600">Free from harmful contaminants, pure water supports your immune system and overall health.</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a1.5 1.5 0 011.5 1.5v1a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 01-3 0M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h4 class="text-xl font-bold text-gray-800 mb-2">Better Taste</h4>
                  <p class="text-gray-600">Our purification process removes unpleasant tastes and odors while retaining beneficial minerals.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
              <div class="text-center">
                <div class="w-32 h-40 mx-auto mb-6 relative">
                  <svg class="w-full h-full" fill="currentColor" viewBox="0 0 100 120">
                    <path d="M30 20 Q30 15 35 15 L65 15 Q70 15 70 20 L70 25 Q75 25 75 30 L75 100 Q75 110 65 110 L35 110 Q25 110 25 100 L25 30 Q25 25 30 25 Z" 
                          fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
                    <path d="M32 35 L68 35 L68 95 Q68 100 63 100 L37 100 Q32 100 32 95 Z" 
                          fill="rgba(135,206,235,0.8)"/>
                    <!-- Floating bubbles -->
                    <circle cx="45" cy="50" r="2" fill="rgba(255,255,255,0.8)">
                      <animate attributeName="cy" values="50;40;50" dur="3s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="55" cy="60" r="1.5" fill="rgba(255,255,255,0.6)">
                      <animate attributeName="cy" values="60;45;60" dur="2.5s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="40" cy="70" r="1" fill="rgba(255,255,255,0.7)">
                      <animate attributeName="cy" values="70;55;70" dur="2s" repeatCount="indefinite"/>
                    </circle>
                  </svg>
                </div>
                <h4 class="text-2xl font-bold mb-4">99.9% Pure</h4>
                <p class="text-lg">Our advanced filtration removes 99.9% of contaminants while preserving essential minerals</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Quality Standards -->
        <div class="bg-gray-50 rounded-2xl p-8">
          <h3 class="text-3xl font-bold text-center text-gray-800 mb-8">Our Quality Standards</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">FDA Approved</h4>
              <p class="text-gray-600">All our processes meet and exceed FDA standards for water quality and safety</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">Lab Tested</h4>
              <p class="text-gray-600">Every batch is tested in our certified laboratory for purity and mineral content</p>
            </div>

            <div class="text-center">
              <div class="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h4 class="text-xl font-bold text-gray-800 mb-2">24/7 Monitoring</h4>
              <p class="text-gray-600">Continuous monitoring ensures consistent quality and immediate response to any issues</p>
            </div>
          </div>
        </div>

        <!-- Environmental Commitment -->
        <div class="mt-16 text-center">
          <h3 class="text-3xl font-bold text-gray-800 mb-8">Environmental Commitment</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-green-50 rounded-lg p-6">
              <div class="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
              </div>
              <h4 class="font-bold text-gray-800 mb-2">100% Recyclable</h4>
              <p class="text-sm text-gray-600">All our bottles are made from recyclable materials</p>
            </div>

            <div class="bg-blue-50 rounded-lg p-6">
              <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h4 class="font-bold text-gray-800 mb-2">Solar Powered</h4>
              <p class="text-sm text-gray-600">Our facilities run on renewable solar energy</p>
            </div>

            <div class="bg-purple-50 rounded-lg p-6">
              <div class="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"/>
                </svg>
              </div>
              <h4 class="font-bold text-gray-800 mb-2">Zero Waste</h4>
              <p class="text-sm text-gray-600">Our production process generates zero waste</p>
            </div>

            <div class="bg-teal-50 rounded-lg p-6">
              <div class="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/>
                </svg>
              </div>
              <h4 class="font-bold text-gray-800 mb-2">Carbon Neutral</h4>
              <p class="text-sm text-gray-600">We offset 100% of our carbon emissions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
