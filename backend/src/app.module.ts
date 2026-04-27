import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { HealthController } from './health/health.controller';
import { OnboardingModule } from './onboarding/onboarding.module';

@Module({
  imports: [OnboardingModule, AuthModule],
  controllers: [HealthController],
})
export class AppModule {}
