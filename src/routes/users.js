import { Router } from 'express';
import pool from '../db.js';
import bcrypt from 'bcrypt';

const router = Router();

function requireAuth(req, res, next) {
  if (!req.session.userId) return res.redirect('/login');
  next();
}

router.use(requireAuth);

// Dashboard - lista todos os usuários
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, DATE_FORMAT(created_at, "%d/%m/%Y %H:%i") AS created_at FROM users ORDER BY created_at DESC'
    );
    res.render('users/dashboard', { users: rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro no servidor');
  }
});

// Perfil do usuário logado
router.get('/me', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [req.session.userId]);
    if (rows.length === 0) return res.redirect('/logout');
    res.render('users/profile', { user: rows[0], error: null, success: null });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro no servidor');
  }
});

// Atualizar perfil
router.post('/me', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const updates = [];
    const params = [];
    if (name) { updates.push('name = ?'); params.push(name); }
    if (email) { updates.push('email = ?'); params.push(email); }
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      updates.push('password_hash = ?');
      params.push(hash);
    }
    if (updates.length === 0) {
      const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [req.session.userId]);
      return res.render('users/profile', { user: rows[0], error: null, success: 'Nada a atualizar.' });
    }
    params.push(req.session.userId);
    const sql = `UPDATE users SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`;
    await pool.query(sql, params);
    const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [req.session.userId]);
    res.render('users/profile', { user: rows[0], error: null, success: 'Dados atualizados com sucesso.' });
  } catch (err) {
    console.error(err);
    const [rows] = await pool.query('SELECT id, name, email FROM users WHERE id = ?', [req.session.userId]);
    res.status(500).render('users/profile', { user: rows[0], error: 'Erro ao atualizar.', success: null });
  }
});

// Excluir conta
router.post('/me/delete', async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id = ?', [req.session.userId]);
    req.session.destroy(() => {
      res.redirect('/login');
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao excluir conta');
  }
});

export default router;


