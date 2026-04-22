import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/postgres';
import { getPostgresConnectionMessage } from '@/lib/postgres-error';

type LoginUser = {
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

    const result = await pool.query<LoginUser>(
      'SELECT id, email, name, password_hash FROM users WHERE email = $1 LIMIT 1',
      [email],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    const user = result.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    const accountType =
      user.email.toLowerCase() === 'anushaanu77342@gmail.com'
        ? 'donor'
        : 'general';

    const response = NextResponse.json({
      message: 'Login successful.',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        accountType,
      },
    });

    response.cookies.set('ecotree_session', String(user.id), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    response.cookies.set('ecotree_account_type', accountType, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    const connectionMessage = getPostgresConnectionMessage(error);
    if (connectionMessage) {
      return NextResponse.json({ message: connectionMessage }, { status: 503 });
    }
    return NextResponse.json(
      { message: 'Something went wrong while logging in.' },
      { status: 500 },
    );
  }
}
