type MysqlLikeError = Error & {
  code?: string;
  errno?: number;
  syscall?: string;
  address?: string;
  port?: number;
};

export function getMysqlConnectionMessage(error: unknown): string | null {
  const err = error as MysqlLikeError;

  if (err?.code === 'ECONNREFUSED') {
    const host = process.env.MYSQL_HOST || 'localhost';
    const port = process.env.MYSQL_PORT || '3306';
    return `Cannot connect to MySQL at ${host}:${port}. Make sure MySQL is running and the host/port are correct.`;
  }

  if (err?.code === 'ER_ACCESS_DENIED_ERROR') {
    return 'MySQL rejected the username/password. Check MYSQL_USER and MYSQL_PASSWORD in .env.';
  }

  if (err?.code === 'ER_BAD_DB_ERROR') {
    return 'The configured MySQL database does not exist. Check MYSQL_DATABASE in .env.';
  }

  return null;
}
