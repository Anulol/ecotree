type PostgresLikeError = Error & {
  code?: string;
};

export function getPostgresConnectionMessage(error: unknown): string | null {
  const err = error as PostgresLikeError;

  if (err?.code === 'ECONNREFUSED') {
    const host = process.env.POSTGRES_HOST || 'localhost';
    const port = process.env.POSTGRES_PORT || '5432';
    return `Cannot connect to PostgreSQL at ${host}:${port}. Make sure the server is running and the host/port are correct.`;
  }

  if (err?.code === '28P01') {
    return 'PostgreSQL rejected the username/password. Check POSTGRES_USER and POSTGRES_PASSWORD in .env.';
  }

  if (err?.code === '3D000') {
    return 'The configured PostgreSQL database does not exist. Check POSTGRES_DATABASE in .env.';
  }

  return null;
}
