import { Router, Request, Response } from 'express';
import { Expo } from 'expo-server-sdk';
import { supabase } from '../lib/supabase';

const router = Router();

function getUserId(req: Request): string {
  return (req.headers['x-user-id'] as string) || process.env.DEV_USER_ID || 'dev-user';
}

/**
 * POST /api/push-token
 * Register an Expo push token for a user.
 */
router.post('/', async (req: Request, res: Response) => {
  const userId = getUserId(req);
  const { token } = req.body as { token?: string };

  if (!token || !Expo.isExpoPushToken(token)) {
    return res.status(400).json({ error: 'Invalid Expo push token' });
  }

  const { error } = await supabase
    .from('push_tokens')
    .upsert({ user_id: userId, token }, { onConflict: 'user_id,token' });

  if (error) return res.status(500).json({ error: error.message });
  return res.json({ message: 'Push token registered' });
});

/**
 * DELETE /api/push-token
 * Unregister a push token.
 */
router.delete('/', async (req: Request, res: Response) => {
  const userId = getUserId(req);
  const { token } = req.body as { token?: string };

  if (!token) return res.status(400).json({ error: 'token is required' });

  const { error } = await supabase
    .from('push_tokens')
    .delete()
    .eq('user_id', userId)
    .eq('token', token);

  if (error) return res.status(500).json({ error: error.message });
  return res.json({ message: 'Token removed' });
});

export default router;
