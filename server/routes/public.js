import { Router } from 'express';
import db from '../db.js';

const router = Router();

// Get public bio page by username
router.get('/:username', (req, res) => {
  try {
    const { username } = req.params;

    const user = db.prepare('SELECT id, username FROM users WHERE LOWER(username) = LOWER(?)').get(username);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const profile = db.prepare('SELECT * FROM profiles WHERE user_id = ?').get(user.id);
    if (!profile || !profile.is_published) {
      return res.status(404).json({ error: 'Profile not found or not published' });
    }

    // Increment view count
    db.prepare('UPDATE profiles SET views = views + 1 WHERE user_id = ?').run(user.id);

    const links = db.prepare('SELECT * FROM links WHERE user_id = ? AND is_active = 1 ORDER BY position ASC').all(user.id);
    const socials = db.prepare('SELECT * FROM social_links WHERE user_id = ? ORDER BY position ASC').all(user.id);
    const theme = db.prepare('SELECT * FROM theme_settings WHERE user_id = ?').get(user.id);

    res.json({
      username: user.username,
      profile: { ...profile, views: profile.views + 1 },
      links,
      socials,
      theme: theme || {}
    });
  } catch (err) {
    console.error('Public profile error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Track link click
router.post('/:username/click/:linkId', (req, res) => {
  try {
    const { username, linkId } = req.params;
    const user = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?)').get(username);
    if (!user) return res.status(404).json({ error: 'Not found' });

    db.prepare('UPDATE links SET click_count = click_count + 1 WHERE id = ? AND user_id = ?')
      .run(linkId, user.id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
