# Using Shared Databases in Your New Project

This guide shows you how to use the shared Docker databases (PostgreSQL, MongoDB, Redis, OpenSearch) in any new project.

## 🎯 Quick Start (3 Steps)

### 1. Copy the setup file to your new project

Choose ONE of these files based on your needs:

**Option A: Quick Reference (Recommended)**
```bash
cp /Users/krishna.kishore/prep_folder/library_system/DB_QUICK_SETUP.md /path/to/your/new/project/
```

**Option B: Full Documentation**
```bash
cp /Users/krishna.kishore/prep_folder/library_system/DATABASE_SETUP.md /path/to/your/new/project/
```

**Option C: Auto-start Script**
```bash
cp /Users/krishna.kishore/prep_folder/library_system/start-databases.sh /path/to/your/new/project/
chmod +x /path/to/your/new/project/start-databases.sh
```

### 2. Start the databases

**Manual start:**
```bash
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose up -d
```

**Or use the script:**
```bash
./start-databases.sh
```

### 3. Use these connection strings in your project

```bash
# PostgreSQL
postgresql://admin:admin123@localhost:5432/library_db

# MongoDB
mongodb://admin:admin123@localhost:27017/library_db?authSource=admin

# Redis
redis://:admin123@localhost:6379

# OpenSearch
http://localhost:9200
```

---

## 📋 Configuration Examples

### Spring Boot

Add to `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/library_db
    username: admin
    password: admin123
  data:
    mongodb:
      uri: mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
    redis:
      host: localhost
      port: 6379
      password: admin123
```

### Node.js

Add to `.env`:
```env
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
REDIS_URL=redis://:admin123@localhost:6379
OPENSEARCH_URL=http://localhost:9200
```

### Python

Add to `.env`:
```env
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
MONGO_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
REDIS_URL=redis://:admin123@localhost:6379
OPENSEARCH_URL=http://localhost:9200
```

---

## 🔄 Retry Logic (Important!)

Since databases might take a few seconds to start, add retry logic to your application:

### Spring Boot
```yaml
spring:
  datasource:
    hikari:
      connection-timeout: 30000
      initialization-fail-timeout: 60000
```

### Node.js
```javascript
async function connectWithRetry(connectFn, name, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      return await connectFn();
    } catch (err) {
      if (i < retries - 1) {
        console.log(`${name} connection failed, retrying...`);
        await new Promise(r => setTimeout(r, 2000));
      } else throw err;
    }
  }
}

// Usage
const db = await connectWithRetry(
  () => mongoose.connect(process.env.MONGODB_URI),
  'MongoDB'
);
```

### Python
```python
def connect_with_retry(connect_func, service_name, retries=5, delay=2):
    for i in range(retries):
        try:
            return connect_func()
        except Exception as e:
            if i < retries - 1:
                print(f"{service_name} connection failed, retrying...")
                time.sleep(delay)
            else:
                raise

# Usage
db = connect_with_retry(
    lambda: psycopg2.connect(os.getenv('DATABASE_URL')),
    'PostgreSQL'
)
```

---

## 🛠️ Common Workflows

### Starting a new development session

```bash
# 1. Start databases (if not already running)
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose up -d

# 2. Wait for them to be ready (30 seconds)
sleep 30

# 3. Start your application
cd /path/to/your/project
npm start  # or mvn spring-boot:run, python app.py, etc.
```

### Checking if databases are running

```bash
docker ps | grep -E "library_postgres|library_mongodb|library_redis|library_opensearch"
```

### Viewing database logs

```bash
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose logs -f postgres
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f opensearch
```

### Connecting to databases directly

```bash
# PostgreSQL
docker exec -it library_postgres psql -U admin -d library_db

# MongoDB
docker exec -it library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin

# Redis
docker exec -it library_redis redis-cli -a admin123

# OpenSearch Dashboards (browser)
open http://localhost:5602
```

---

## 📦 Files Available

| File | Purpose | When to Use |
|------|---------|-------------|
| `DB_QUICK_SETUP.md` | Quick reference with connection strings | Copy to every new project |
| `DATABASE_SETUP.md` | Complete documentation with examples | When you need detailed info |
| `start-databases.sh` | Auto-start script with health checks | Add to project scripts |
| `docker-compose.yml` | Docker configuration | Don't copy - use centrally |
| `QUICK_REFERENCE.md` | Cheat sheet | Quick lookups |

---

## 💡 Best Practices

### 1. **Use environment variables**
Never hardcode credentials. Always use `.env` files:

```bash
# .env
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
```

### 2. **Add retry logic**
Databases might not be ready immediately. Always retry connections.

### 3. **Use separate databases per project**
Create different databases for each project:

```sql
-- PostgreSQL
CREATE DATABASE my_project_db;

-- MongoDB
use my_project_db
```

Then update your connection string:
```bash
postgresql://admin:admin123@localhost:5432/my_project_db
```

### 4. **Add to .gitignore**
```gitignore
.env
.env.local
```

### 5. **Document in your project README**
Add a "Database Setup" section pointing to the copied file:

```markdown
## Database Setup

This project uses shared Docker databases. See [DB_QUICK_SETUP.md](./DB_QUICK_SETUP.md) for connection details.

To start databases:
\`\`\`bash
./start-databases.sh
\`\`\`
```

---

## 🔍 Troubleshooting

### "Connection refused" errors

**Solution:** Databases aren't running or not ready yet.

```bash
# Start databases
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose up -d

# Wait 30 seconds
sleep 30

# Retry your app
```

### "Authentication failed" errors

**Solution:** Check credentials in your config match these:

- PostgreSQL: user=`admin`, password=`admin123`
- MongoDB: user=`admin`, password=`admin123`, authSource=`admin`
- Redis: password=`admin123`

### Port already in use

**Solution:** Another service is using the port. Either:
1. Stop the conflicting service
2. Change the port in `docker-compose.yml`

### Databases running but app can't connect

**Solution:** If your app runs in Docker, use `host.docker.internal` instead of `localhost`:

```yaml
environment:
  DATABASE_URL: postgresql://admin:admin123@host.docker.internal:5432/library_db
```

---

## 🎓 Example Project Setup

Here's a complete example for a new Node.js project:

```bash
# 1. Create new project
mkdir my-new-project
cd my-new-project
npm init -y

# 2. Copy database setup
cp /Users/krishna.kishore/prep_folder/library_system/DB_QUICK_SETUP.md .
cp /Users/krishna.kishore/prep_folder/library_system/start-databases.sh .
chmod +x start-databases.sh

# 3. Create .env file
cat > .env << EOF
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
REDIS_URL=redis://:admin123@localhost:6379
OPENSEARCH_URL=http://localhost:9200
EOF

# 4. Add to .gitignore
echo ".env" >> .gitignore

# 5. Start databases
./start-databases.sh

# 6. Install dependencies and start coding!
npm install pg mongoose redis
```

---

## 📞 Quick Reference

**Database Location:** `/Users/krishna.kishore/prep_folder/library_system`

**Start Command:**
```bash
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose up -d
```

**Stop Command:**
```bash
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose down
```

**Connection Strings:**
```
PostgreSQL: postgresql://admin:admin123@localhost:5432/library_db
MongoDB:    mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
Redis:      redis://:admin123@localhost:6379
OpenSearch: http://localhost:9200
```

**Ports:**
- PostgreSQL: 5432
- MongoDB: 27017
- Redis: 6379
- OpenSearch: 9200
- Dashboards: 5602

---

**🎉 You're all set! Copy the files you need and start building!**
