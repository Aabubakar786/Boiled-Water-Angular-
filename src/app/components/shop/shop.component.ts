import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="shop" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our <span class="text-blue-600">Water Products</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our premium collection of purified water bottles, perfect for every occasion
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <!-- 19L Bottle -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div class="relative bg-gradient-to-br from-blue-500 to-blue-700 p-8 text-center">
              <div class="w-32 h-40 mx-auto mb-4 relative">
                <svg class="w-full h-full text-white" fill="currentColor" viewBox="0 0 100 120">
                  <path d="M30 20 Q30 15 35 15 L65 15 Q70 15 70 20 L70 25 Q75 25 75 30 L75 100 Q75 110 65 110 L35 110 Q25 110 25 100 L25 30 Q25 25 30 25 Z" 
                        fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
                  <path d="M32 35 L68 35 L68 95 Q68 100 63 100 L37 100 Q32 100 32 95 Z" 
                        fill="rgba(135,206,235,0.8)"/>
                  <text x="50" y="70" text-anchor="middle" class="text-xs font-bold fill-blue-700">19L</text>
                </svg>
              </div>
              <div class="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                Popular
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold text-gray-800 mb-2">19L Family Pack</h3>
              <p class="text-gray-600 mb-4">Perfect for families and offices. Long-lasting pure water supply.</p>
              <div class="flex items-center justify-between mb-6">
                <div>
                  <span class="text-3xl font-bold text-blue-600">$12.99</span>
                  <span class="text-gray-500 line-through ml-2">$15.99</span>
                </div>
                <div class="text-green-600 font-semibold">Save 19%</div>
              </div>
              <ul class="text-sm text-gray-600 mb-6 space-y-2">
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Ultra-purified water
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  BPA-free container
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Free home delivery
                </li>
              </ul>
              <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                Order Now
              </button>
            </div>
          </div>

          <!-- 1500ml Bottle -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div class="relative bg-gradient-to-br from-green-500 to-green-700 p-8 text-center">
              <div class="w-24 h-32 mx-auto mb-4 relative">
                <svg class="w-full h-full text-white" fill="currentColor" viewBox="0 0 80 100">
                  <path d="M25 15 Q25 12 28 12 L52 12 Q55 12 55 15 L55 18 Q58 18 58 21 L58 85 Q58 92 52 92 L28 92 Q22 92 22 85 L22 21 Q22 18 25 18 Z" 
                        fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
                  <path d="M27 25 L53 25 L53 80 Q53 85 48 85 L32 85 Q27 85 27 80 Z" 
                        fill="rgba(135,206,235,0.8)"/>
                  <text x="40" y="55" text-anchor="middle" class="text-xs font-bold fill-green-700">1.5L</text>
                </svg>
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold text-gray-800 mb-2">1500ml Premium</h3>
              <p class="text-gray-600 mb-4">Ideal for daily hydration and outdoor activities.</p>
              <div class="flex items-center justify-between mb-6">
                <div>
                  <span class="text-3xl font-bold text-green-600">$2.99</span>
                  <span class="text-gray-500 line-through ml-2">$3.49</span>
                </div>
                <div class="text-green-600 font-semibold">Save 14%</div>
              </div>
              <ul class="text-sm text-gray-600 mb-6 space-y-2">
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Mineral enriched
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Recyclable bottle
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Perfect for sports
                </li>
              </ul>
              <button class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                Order Now
              </button>
            </div>
          </div>

          <!-- 500ml Bottle -->
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div class="relative bg-gradient-to-br from-purple-500 to-purple-700 p-8 text-center">
              <div class="w-16 h-24 mx-auto mb-4 relative">
                <svg class="w-full h-full text-white" fill="currentColor" viewBox="0 0 60 80">
                  <path d="M18 12 Q18 10 20 10 L40 10 Q42 10 42 12 L42 14 Q44 14 44 16 L44 68 Q44 74 40 74 L20 74 Q16 74 16 68 L16 16 Q16 14 18 14 Z" 
                        fill="rgba(255,255,255,0.9)" stroke="rgba(255,255,255,1)" stroke-width="1"/>
                  <path d="M20 20 L40 20 L40 62 Q40 66 36 66 L24 66 Q20 66 20 62 Z" 
                        fill="rgba(135,206,235,0.8)"/>
                  <text x="30" y="45" text-anchor="middle" class="text-xs font-bold fill-purple-700">500ml</text>
                </svg>
              </div>
              <div class="absolute top-4 right-4 bg-orange-400 text-orange-900 px-3 py-1 rounded-full text-sm font-bold">
                Handy
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-2xl font-bold text-gray-800 mb-2">500ml Compact</h3>
              <p class="text-gray-600 mb-4">Convenient size for on-the-go hydration needs.</p>
              <div class="flex items-center justify-between mb-6">
                <div>
                  <span class="text-3xl font-bold text-purple-600">$1.49</span>
                  <span class="text-gray-500 line-through ml-2">$1.79</span>
                </div>
                <div class="text-green-600 font-semibold">Save 17%</div>
              </div>
              <ul class="text-sm text-gray-600 mb-6 space-y-2">
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Portable design
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Easy grip bottle
                </li>
                <li class="flex items-center">
                  <svg class="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                  </svg>
                  Quick hydration
                </li>
              </ul>
              <button class="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
                Order Now
              </button>
            </div>
          </div>
        </div>

        <!-- Bulk Order Section -->
        <div class="mt-16 bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 class="text-3xl font-bold mb-4">Need Bulk Orders?</h3>
          <p class="text-xl mb-6">Get special discounts for orders above 50 bottles</p>
          <button class="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors duration-300">
            Contact for Bulk Orders
          </button>
        </div>
      </div>
    </section>
  `
})
export class ShopComponent {}
