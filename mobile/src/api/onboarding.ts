import { apiGet } from './client';

export type OnboardingFeature = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

type FeaturesResponse = {
  features: OnboardingFeature[];
};

export function fetchOnboardingFeatures(): Promise<FeaturesResponse> {
  return apiGet<FeaturesResponse>('/onboarding/features');
}
