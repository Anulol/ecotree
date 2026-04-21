import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/postgres';
import { getPostgresConnectionMessage } from '@/lib/postgres-error';

type ExistingUser = {
  id: number;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: 'Name, email, and password are required.' },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: 'Password must be at least 6 characters.' },
        { status: 400 },
      );
    }

    const existingResult = await pool.query<ExistingUser>(
      'SELECT id FROM users WHERE email = $1 LIMIT 1',
      [email],
    );

    if (existingResult.rows.length > 0) {
      return NextResponse.json(
        { message: 'An account with this email already exists.' },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const insertResult = await pool.query<{ id: number }>(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
      [name, email, passwordHash],
    );

    return NextResponse.json(
      {
        message: 'Signup successful.',
        user: {
          id: insertResult.rows[0].id,
          name,
          email,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Signup error:', error);
    const connectionMessage = getPostgresConnectionMessage(error);
    if (connectionMessage) {
      return NextResponse.json({ message: connectionMessage }, { status: 503 });
    }
    return NextResponse.json(
      { message: 'Something went wrong while signing up.' },
      { status: 500 },
    );
  }
}
