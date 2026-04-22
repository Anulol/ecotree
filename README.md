# ecotree-project
ecotree project new

## PostgreSQL Login Setup

The project now includes:
- `GET /login` page: [app/login/page.tsx](/c:/Users/HP/ecotree-project/app/login/page.tsx)
- `POST /api/login` API: [app/api/login/route.ts](/c:/Users/HP/ecotree-project/app/api/login/route.ts)
- PostgreSQL pool helper: [lib/postgres.ts](/c:/Users/HP/ecotree-project/lib/postgres.ts)

Create the `users` table:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(191) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  account_type VARCHAR(20) NOT NULL DEFAULT 'general',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Insert a test user (replace hash with your own bcrypt hash):

```sql
INSERT INTO users (name, email, password_hash)
VALUES ('Demo User', 'demo@example.com', '$2a$10$exampleReplaceWithRealBcryptHash');
```

Create a dedicated donor table (used by login role detection):

```sql
CREATE TABLE donors (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  email VARCHAR(191) UNIQUE NOT NULL,
  source VARCHAR(40) NOT NULL DEFAULT 'manual',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Add donor users:

```sql
INSERT INTO donors (user_id, email, source)
SELECT id, email, 'manual'
FROM users
WHERE LOWER(email) = LOWER('donor@example.com')
ON CONFLICT (email) DO UPDATE SET user_id = EXCLUDED.user_id;
```

Set PostgreSQL env value in `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecotree"
```
