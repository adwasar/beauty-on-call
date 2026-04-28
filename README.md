# Beauty on Call

Мобільний додаток для пошуку beauty-послуг.

## Вимоги

- Node.js (версія 18+)
- npm або yarn
- Expo Go на мобільному пристрої або емулятор (iOS/Android)

## Встановлення та запуск

```bash
cd beauty-on-call

# Встановлення залежностей мобільного застосунку
npm install

# Встановлення залежностей серверу
cd backend
npm install

# Запуск локального серверу:
npm install
npm run start:dev

# Запуск мобільного додатку:
cd ../
npx expo start
```

## Структура проекту

```
app/                    # Екрани (expo-router)
├── _layout.tsx        # Кореневий layout з підключенням шрифтів
├── intro.tsx          # Вступний екран
├── role.tsx           # Вибір ролі (майстер/клієнт)
└── register.tsx       # Реєстрація

src/
├── components/
│   ├── Button.tsx     # Універсальна кнопка (transparent/filled)
│   └── IntroCards.tsx # Картки з зображеннями
└── api/
    └── auth.ts        # API для авторизації

assets/
├── fonts/             # Comic Neue шрифти
├── onboarding/        # Зображення для інтро
└── cards-block/       # Картки послуг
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
