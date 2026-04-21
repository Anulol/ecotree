# ecotree-project
ecotree project new

## MySQL Login Setup

The project now includes:
- `GET /login` page: [app/login/page.tsx](/c:/Users/HP/ecotree-project/app/login/page.tsx)
- `POST /api/login` API: [app/api/login/route.ts](/c:/Users/HP/ecotree-project/app/api/login/route.ts)
- MySQL pool helper: [lib/mysql.ts](/c:/Users/HP/ecotree-project/lib/mysql.ts)

Create the `users` table:

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Insert a test user (replace hash with your own bcrypt hash):

```sql
INSERT INTO users (name, email, password_hash)
VALUES ('Demo User', 'demo@example.com', '$2a$10$exampleReplaceWithRealBcryptHash');
```

Set MySQL env values in `.env`:

```env
MYSQL_HOST="localhost"
MYSQL_PORT="3306"
MYSQL_USER="root"
MYSQL_PASSWORD=""
MYSQL_DATABASE="ecotree"
```
