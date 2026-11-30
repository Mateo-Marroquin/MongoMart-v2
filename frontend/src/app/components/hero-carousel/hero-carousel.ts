import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-carousel',
  imports: [],
  templateUrl: './hero-carousel.html',
  styleUrl: './hero-carousel.css',
})
export class HeroCarousel {

  goToSlide(carousel: HTMLElement, slideIndex: number) {
    const slideWidth = carousel.clientWidth;
    carousel.scrollTo({
      left: slideWidth * slideIndex,
      behavior: 'smooth'
    });
  }


}
