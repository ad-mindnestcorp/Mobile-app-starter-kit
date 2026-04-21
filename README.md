# Mobile Starter Kit

A production-ready Expo/React Native starter kit with authentication, theming, analytics, push notifications, and more.

## Features

- **Authentication** — Supabase Auth with email/password and Google OAuth
- **Theming** — Dark/light mode with full color system
- **Navigation** — File-based routing with Expo Router
- **State Management** — React Query with offline persistence
- **Analytics** — Mixpanel integration
- **Error Monitoring** — Sentry for crash reporting
- **Push Notifications** — Expo notifications with backend support
- **Internationalization** — i18next for multi-language support
- **Form Handling** — React Hook Form with Zod validation
- **TypeScript** — Full type safety throughout
- **Testing** — Jest with React Native Testing Library

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Clone or use this template:

```bash
git clone <your-repo-url> my-app
cd my-app
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

4. Fill in your environment variables in `.env`:

```env
# Supabase (required)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Analytics (optional)
EXPO_PUBLIC_MIXPANEL_TOKEN=your-mixpanel-token

# Sentry (optional)
EXPO_PUBLIC_SENTRY_DSN=your-sentry-dsn

# Backend API (optional)
EXPO_PUBLIC_API_URL=http://localhost:3000
```

5. Start the development server:

```bash
npm start
```

6. Run on your device:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app

## Project Structure

```
├── app/                    # Expo Router screens
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/            # Main tab screens
│   │   ├── index.tsx      # Home
│   │   ├── explore.tsx    # Explore
│   │   ├── notifications.tsx
│   │   └── profile.tsx
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry redirect
├── backend/               # Express backend template
│   └── src/
│       ├── index.ts       # Server entry
│       ├── lib/           # Supabase client
│       └── routes/        # API routes
├── components/            # Reusable UI components
├── constants/             # Theme, colors, etc.
├── context/               # React contexts
│   ├── auth.tsx           # Authentication
│   └── theme-context.tsx  # Theme provider
├── hooks/                 # Custom hooks
├── lib/                   # Utilities and services
│   ├── api.ts            # API client
│   ├── supabase.ts       # Supabase client
│   ├── analytics.ts      # Mixpanel
│   ├── sentry.ts         # Error monitoring
│   ├── notifications.ts  # Push notifications
│   └── i18n.ts           # Internationalization
├── locales/              # Translation files
│   └── en.json
└── __tests__/            # Test files
```

## Configuration

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Enable Email auth in Authentication settings
3. (Optional) Enable Google OAuth provider
4. Copy URL and anon key to your `.env`

For Google OAuth, configure the redirect URL:
```
myapp://auth/callback
```

### Push Notifications

Push notifications require:
1. Setting up the backend (see Backend section)
2. Creating a `push_tokens` table in Supabase:

```sql
create table push_tokens (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  token text not null,
  created_at timestamp with time zone default now(),
  unique(user_id, token)
);
```

### Analytics (Mixpanel)

1. Create a project at [mixpanel.com](https://mixpanel.com)
2. Copy your project token to `EXPO_PUBLIC_MIXPANEL_TOKEN`

### Error Monitoring (Sentry)

1. Create a project at [sentry.io](https://sentry.io)
2. Copy your DSN to `EXPO_PUBLIC_SENTRY_DSN`

## Backend

The included backend is a minimal Express server with:
- Supabase integration
- Push token management
- Health check endpoint

### Running the Backend

```bash
cd backend
cp .env.example .env
# Fill in your Supabase credentials
npm install
npm run dev
```

### Adding API Routes

Create new route files in `backend/src/routes/`:

```typescript
// backend/src/routes/items.ts
import { Router, Request, Response } from 'express';
import { supabase } from '../lib/supabase';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { data, error } = await supabase.from('items').select('*');
  if (error) return res.status(500).json({ error: error.message });
  return res.json({ data });
});

export default router;
```

Then register in `backend/src/index.ts`:

```typescript
import itemsRouter from './routes/items';
app.use('/api/items', itemsRouter);
```

## Adding New Screens

### Tab Screen

1. Create file in `app/(tabs)/`:

```typescript
// app/(tabs)/settings.tsx
export default function SettingsScreen() {
  return <View><Text>Settings</Text></View>;
}
```

2. Add to tab layout in `app/(tabs)/_layout.tsx`

### Modal/Detail Screen

1. Create file in `app/`:

```typescript
// app/item/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams();
  return <View><Text>Item {id}</Text></View>;
}
```

2. Navigate to it:

```typescript
import { router } from 'expo-router';
router.push(`/item/${itemId}`);
```

## Customization

### Branding

1. Update `app.json`:
   - `name`, `slug`, `scheme`
   - Replace icons in `assets/images/`

2. Update theme colors in `constants/theme.ts`

3. Update app name in UI:
   - `app/(tabs)/index.tsx` — logo text
   - `app/(tabs)/profile.tsx` — footer text

### Adding Dependencies

```bash
npx expo install <package-name>
```

## Building for Production

### EAS Build Setup

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build Commands

```bash
# iOS
eas build --platform ios

# Android
eas build --platform android

# Both
eas build --platform all
```

## Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run ios` | Run on iOS Simulator |
| `npm run android` | Run on Android Emulator |
| `npm run web` | Run in web browser |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |

## License

MIT
