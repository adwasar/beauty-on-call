import { Injectable } from '@nestjs/common';

type OnboardingFeature = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

@Injectable()
export class OnboardingService {
  getFeatures(): { features: OnboardingFeature[] } {
    return {
      features: [
        {
          id: 'quick-booking',
          title: 'Quick booking',
          description: 'Book beauty services in a few taps.',
          imageUrl: 'https://placehold.co/600x400?text=Booking',
        },
        {
          id: 'trusted-masters',
          title: 'Trusted masters',
          description: 'Find professionals based on ratings and reviews.',
          imageUrl: 'https://placehold.co/600x400?text=Masters',
        },
        {
          id: 'secure-payments',
          title: 'Secure payments',
          description: 'Pay safely and manage your bookings in one place.',
          imageUrl: 'https://placehold.co/600x400?text=Payments',
        },
      ],
    };
  }
}
