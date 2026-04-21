import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import type { RowDataPacket } from 'mysql2';
import pool from '@/lib/mysql';
import { getMysqlConnectionMessage } from '@/lib/mysql-error';

type LoginUser = RowDataPacket & {
  id: number;
  email: string;
  name: string | null;
  password_hash: string;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email and password are required.' },
        { status: 400 },
      );
    }

    const [rows] = await pool.execute<LoginUser[]>(
      'SELECT id, email, name, password_hash FROM users WHERE email = ? LIMIT 1',
      [email],
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    return NextResponse.json({
      message: 'Login successful.',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    const connectionMessage = getMysqlConnectionMessage(error);
    if (connectionMessage) {
      return NextResponse.json({ message: connectionMessage }, { status: 503 });
    }
    return NextResponse.json(
      { message: 'Something went wrong while logging in.' },
      { status: 500 },
    );
  }
}
