# Database Configuration - Quick Setup

> **Copy this file to your new repository and use these connection details**

## TL;DR - Connection Strings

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

## Start Databases (if not running)

```bash
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose up -d
```

**Wait 30 seconds for services to be ready**, then verify:

```bash
docker-compose ps
```

---

## Spring Boot Configuration

**application.yml:**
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

**application.properties:**
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/library_db
spring.datasource.username=admin
spring.datasource.password=admin123
spring.data.mongodb.uri=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.data.redis.password=admin123
```

---

## Node.js Configuration

**.env:**
```env
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
REDIS_URL=redis://:admin123@localhost:6379
OPENSEARCH_URL=http://localhost:9200
```

**With retry logic:**
```javascript
async function connectWithRetry(connectFn, name, retries = 5) {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await connectFn();
      console.log(`${name} connected`);
      return conn;
    } catch (err) {
      console.log(`${name} attempt ${i + 1} failed, retrying...`);
      if (i < retries - 1) await new Promise(r => setTimeout(r, 2000));
      else throw err;
    }
  }
}
```

---

## Python Configuration

**.env:**
```env
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
MONGO_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
REDIS_URL=redis://:admin123@localhost:6379
OPENSEARCH_URL=http://localhost:9200
```

**With retry logic:**
```python
import time

def connect_with_retry(connect_func, service_name, retries=5, delay=2):
    for i in range(retries):
        try:
            conn = connect_func()
            print(f"{service_name} connected")
            return conn
        except Exception as e:
            print(f"{service_name} attempt {i + 1} failed, retrying...")
            if i < retries - 1:
                time.sleep(delay)
            else:
                raise
```

---

## Docker Compose (for your app)

If your app runs in Docker, use `host.docker.internal`:

```yaml
services:
  your-app:
    environment:
      DATABASE_URL: postgresql://admin:admin123@host.docker.internal:5432/library_db
      MONGODB_URI: mongodb://admin:admin123@host.docker.internal:27017/library_db?authSource=admin
      REDIS_URL: redis://:admin123@host.docker.internal:6379
      OPENSEARCH_URL: http://host.docker.internal:9200
```

---

## Troubleshooting

**Services not running?**
```bash
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose up -d
sleep 30  # Wait for services to be ready
```

**Connection refused?**
```bash
# Check if services are healthy
docker-compose ps

# View logs
docker-compose logs -f
```

**Reset everything (⚠️ deletes all data):**
```bash
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose down -v
docker-compose up -d
```

---

## Connection Details

| Service | Host | Port | User | Password | Database |
|---------|------|------|------|----------|----------|
| PostgreSQL | localhost | 5432 | admin | admin123 | library_db |
| MongoDB | localhost | 27017 | admin | admin123 | library_db |
| Redis | localhost | 6379 | - | admin123 | - |
| OpenSearch | localhost | 9200 | - | - | - |

**OpenSearch Dashboards UI:** http://localhost:5602

---

## Common Commands

```bash
# Start databases
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose up -d

# Stop databases
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose down

# Check status
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose ps

# View logs
cd /Users/krishna.kishore/prep_folder/library_system && docker-compose logs -f

# Connect to PostgreSQL
docker exec -it library_postgres psql -U admin -d library_db

# Connect to MongoDB
docker exec -it library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin

# Connect to Redis
docker exec -it library_redis redis-cli -a admin123
```

---

**📁 Full documentation:** `/Users/krishna.kishore/prep_folder/library_system/DATABASE_SETUP.md`
