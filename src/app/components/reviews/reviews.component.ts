import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="reviews" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our <span class="text-blue-600">Customers Say</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about AquaBird
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <!-- Review 1 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "AquaBird has completely changed our family's hydration habits. The water tastes incredibly fresh and pure. We've been using their 19L bottles for months now, and the quality is consistently excellent."
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                SM
              </div>
              <div>
                <h4 class="font-bold text-gray-800">Sarah Mitchell</h4>
                <p class="text-gray-600 text-sm">Family of 4, Regular Customer</p>
              </div>
            </div>
          </div>

          <!-- Review 2 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "As a fitness enthusiast, I need clean, refreshing water throughout the day. AquaBird's 1.5L bottles are perfect for my gym sessions. The mineral content is just right, and I feel more energized."
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                MJ
              </div>
              <div>
                <h4 class="font-bold text-gray-800">Michael Johnson</h4>
                <p class="text-gray-600 text-sm">Fitness Trainer</p>
              </div>
            </div>
          </div>

          <!-- Review 3 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "Our office has been using AquaBird for over a year. The delivery service is prompt, and the water quality is exceptional. Our employees love it, and it's become an essential part of our workplace."
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                EW
              </div>
              <div>
                <h4 class="font-bold text-gray-800">Emily Watson</h4>
                <p class="text-gray-600 text-sm">Office Manager</p>
              </div>
            </div>
          </div>

          <!-- Review 4 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "The convenience of having pure water delivered to my doorstep is unmatched. AquaBird's customer service is excellent, and I never have to worry about running out of clean drinking water."
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                DL
              </div>
              <div>
                <h4 class="font-bold text-gray-800">David Lee</h4>
                <p class="text-gray-600 text-sm">Home User</p>
              </div>
            </div>
          </div>

          <!-- Review 5 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "I've tried many water brands, but AquaBird stands out for its purity and taste. The 500ml bottles are perfect for my daily commute, and I feel confident about the quality I'm consuming."
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                AR
              </div>
              <div>
                <h4 class="font-bold text-gray-800">Anna Rodriguez</h4>
                <p class="text-gray-600 text-sm">Daily Commuter</p>
              </div>
            </div>
          </div>

          <!-- Review 6 -->
          <div class="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <div class="flex text-yellow-400">
                <svg *ngFor="let star of [1,2,3,4,5]" class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <p class="text-gray-700 mb-4 italic">
              "AquaBird has been our go-to water supplier for events and gatherings. The bulk ordering process is smooth, and the quality is always consistent. Highly recommended for any occasion!"
            </p>
            <div class="flex items-center">
              <div class="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                RT
              </div>
              <div>
                <h4 class="font-bold text-gray-800">Robert Thompson</h4>
                <p class="text-gray-600 text-sm">Event Organizer</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics Section -->
        <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div class="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
            <div class="text-gray-600">Happy Customers</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-green-600 mb-2">500,000+</div>
            <div class="text-gray-600">Bottles Delivered</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-purple-600 mb-2">99.8%</div>
            <div class="text-gray-600">Satisfaction Rate</div>
          </div>
          <div>
            <div class="text-4xl font-bold text-red-600 mb-2">24/7</div>
            <div class="text-gray-600">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ReviewsComponent {}
