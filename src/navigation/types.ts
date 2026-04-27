export type UserRole = 'master' | 'client';

export type RootStackParamList = {
  Splash: undefined;
  Intro: undefined;
  Role: undefined;
  Register: {
    role: UserRole;
  };
};
