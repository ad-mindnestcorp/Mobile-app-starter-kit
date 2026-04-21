/**
 * Unit tests for the i18n module.
 * Verifies key translation strings resolve correctly for the 'en' locale.
 */

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', regionCode: 'US' }],
}));

import { initI18n } from '@/lib/i18n';
import i18n from '@/lib/i18n';

beforeAll(() => {
  initI18n();
});

describe('i18n — English translations', () => {
  it('resolves home.title', () => {
    expect(i18n.t('home.title')).toBe('Home');
  });

  it('resolves auth.signIn', () => {
    expect(i18n.t('auth.signIn')).toBe('Sign In');
  });

  it('resolves common.retry', () => {
    expect(i18n.t('common.retry')).toBe('Retry');
  });

  it('falls back gracefully for missing key', () => {
    const result = i18n.t('non.existent.key' as never);
    expect(typeof result).toBe('string');
  });

  it('resolves explore.title', () => {
    expect(i18n.t('explore.title')).toBe('Explore');
  });

  it('resolves notifications.title', () => {
    expect(i18n.t('notifications.title')).toBe('Notifications');
  });

  it('resolves profile.title', () => {
    expect(i18n.t('profile.title')).toBe('Profile');
  });
});
