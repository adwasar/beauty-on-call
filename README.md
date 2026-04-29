# Beauty on Call

Мобільний додаток для пошуку beauty-послуг.

## Вимоги

- Node.js (версія 18+)
- npm або yarn
- Expo Go на мобільному пристрої або емулятор (iOS/Android)

## Встановлення та запуск

### Backend (сервер)

```bash
cd backend

# Встановлення залежностей
npm install

# Запуск серверу в режимі розробки
npm run start:dev

# Або запуск зібраного проекту
npm run build
npm start
```

### Mobile (мобільний додаток)

```bash
cd mobile

# Встановлення залежностей
npm install

# Запуск мобільного додатку
npx expo start

# Або для конкретної платформи:
npx expo start --android
npx expo start --ios
npx expo start --web
```

## Структура проекту

```
beauty-on-call/
├── backend/                      # NestJS сервер
│   ├── src/
│   │   ├── main.ts              # Точка входу
│   │   ├── app.module.ts        # Кореневий модуль
│   │   └── auth/                # Модуль авторизації
│   │       ├── auth.module.ts
│   │       ├── auth.controller.ts
│   │       ├── auth.service.ts
│   │       ├── dto/
│   │       │   ├── login.dto.ts
│   │       │   └── register.dto.ts
│   │       └── types/
│   │           └── auth-response.type.ts
│   ├── package.json
│   └── tsconfig.json
│
└── mobile/                       # React Native (Expo) додаток
    ├── src/
    │   ├── app/                 # Екрани (expo-router)
    │   │   ├── _layout.tsx     # Кореневий layout з підключенням шрифтів
    │   │   ├── index.tsx       # Головна сторінка
    │   │   ├── intro.tsx       # Вступний екран
    │   │   ├── role.tsx        # Вибір ролі (майстер/клієнт)
    │   │   └── register.tsx    # Реєстрація
    │   ├── components/
    │   │   ├── Button.tsx      # Універсальна кнопка (transparent/filled)
    │   │   └── CardsBlock.tsx  # Картки послуг
    │   └── api/
    │       ├── client.ts       # HTTP клієнт
    │       ├── auth.ts         # API для авторизації
    │       └── onboarding.ts   # API для онбордингу
    ├── assets/
    │   ├── fonts/              # Comic Neue шрифти
    │   ├── onboarding/         # Зображення для інтро
    │   └── cards-block/        # Картки послуг
    ├── package.json
    └── tsconfig.json
```

## Використовувані шрифти

Проект використовує **Comic Neue** (Regular, Bold, Italic, BoldItalic).
Шрифти підключаються в `app/_layout.tsx` через `expo-font`.

Приклад використання:
```tsx
const styles = StyleSheet.create({
  text: {
    fontFamily: 'ComicNeue-Regular', // або ComicNeue-Bold, ComicNeue-Italic
  },
});
```

## Компоненти

### Button
Універсальний компонент кнопки з двома варіантами:
- `variant="filled"` — рожевий фон (#FF9AD7)
- `variant="transparent"` — прозорий з білою рамкою

```tsx
import Button from '../src/components/Button';

<Button title="Текст" variant="filled" onPress={() => {}} />
<Button title="Текст" variant="transparent" buttonStyle={styles.margin} />
```

### IntroCards
Компонент карток з зображеннями, які передаються через props:

```tsx
import IntroCards from '../components/IntroCards';

const images = [
  require('../assets/onboarding/role_photo_1.png'),
  require('../assets/onboarding/role_photo_2.png'),
  require('../assets/onboarding/role_photo_3.png'),
];

<IntroCards images={images} />
```

## Примітки

- Проект використовує Expo SDK 54
