import { z } from 'zod';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../config/supabase.js';

// In-memory user database
const memoryUsers = [];

// Initialize pre-seeded demo accounts for immediate access
const seedDemoAccounts = async () => {
  if (memoryUsers.length === 0) {
    const salt = await bcrypt.genSalt(10);
    const passHash = await bcrypt.hash('password123', salt);
    
    memoryUsers.push({
      id: 'demo-admin-id',
      name: 'Aphro Admin',
      username: 'admin',
      password_hash: passHash,
      role: 'admin',
      created_at: new Date().toISOString()
    });

    memoryUsers.push({
      id: 'demo-customer-id',
      name: 'Demo Customer',
      username: 'customer',
      password_hash: passHash,
      role: 'customer',
      created_at: new Date().toISOString()
    });

    memoryUsers.push({
      id: 'demo-user-id',
      name: 'Demo User',
      username: 'demo',
      password_hash: passHash,
      role: 'customer',
      created_at: new Date().toISOString()
    });
  }
};
seedDemoAccounts();

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
  role: z.enum(['customer', 'admin']).optional().default('customer')
});

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required')
});

export const register = async (req, res, next) => {
  try {
    const validated = registerSchema.parse(req.body);
    const { username, password, role } = validated;

    const cleanUsername = username.trim().toLowerCase();
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    let newUser = null;

    if (supabase) {
      const { data: existing } = await supabase
        .from('users')
        .select('id')
        .eq('username', cleanUsername)
        .single();

      if (existing) {
        return res.status(400).json({ success: false, message: 'Username already taken' });
      }

      const { data, error } = await supabase
        .from('users')
        .insert([{ name: cleanUsername, username: cleanUsername, password_hash, role }])
        .select('id, name, username, role, created_at')
        .single();

      if (!error && data) {
        newUser = data;
      }
    }

    if (!newUser) {
      const existing = memoryUsers.find(u => u.username === cleanUsername);
      if (existing) {
        return res.status(400).json({ success: false, message: 'Username already taken' });
      }

      newUser = {
        id: 'user-' + Date.now(),
        name: cleanUsername,
        username: cleanUsername,
        password_hash,
        role,
        created_at: new Date().toISOString()
      };
      memoryUsers.push(newUser);
    }

    const jwtSecret = process.env.JWT_SECRET || 'super_secret_jwt_key_aphro_ai_2026';
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, name: newUser.name || newUser.username, role: newUser.role },
      jwtSecret,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name || newUser.username,
        username: newUser.username,
        role: newUser.role
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const validated = loginSchema.parse(req.body);
    const { username, password } = validated;

    const cleanUsername = username.trim().toLowerCase();
    let user = null;

    if (supabase) {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', cleanUsername)
        .single();

      if (!error && data) {
        user = data;
      }
    }

    if (!user) {
      user = memoryUsers.find(u => u.username === cleanUsername);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid username or password' });
    }

    const jwtSecret = process.env.JWT_SECRET || 'super_secret_jwt_key_aphro_ai_2026';
    const token = jwt.sign(
      { id: user.id, username: user.username, name: user.name || user.username, role: user.role },
      jwtSecret,
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name || user.username,
        username: user.username,
        role: user.role
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    next(error);
  }
};
