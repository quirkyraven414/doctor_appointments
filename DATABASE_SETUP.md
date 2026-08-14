# Database Setup Guide

This project uses shared Docker databases (PostgreSQL, MongoDB, Redis, OpenSearch) running on your local machine.

## Prerequisites

The following Docker containers must be running on your system:
- PostgreSQL (port 5432)
- MongoDB (port 27017)
- Redis (port 6379)
- OpenSearch (port 9200)
- OpenSearch Dashboards (port 5602) - Optional

## Quick Start

### 1. Check if databases are running

```bash
docker ps | grep -E "library_postgres|library_mongodb|library_redis|library_opensearch"
```

If you see all four containers running, skip to step 3.

### 2. Start the databases (if not running)

Navigate to the database setup directory and start the services:

```bash
cd /Users/krishna.kishore/prep_folder/library_system
docker-compose up -d
```

Wait for services to be healthy (usually 30-60 seconds):

```bash
# Check status
docker-compose ps

# Wait for all services to show "healthy" status
# You can also check logs
docker-compose logs -f
```

### 3. Verify connectivity

Test each service:

```bash
# PostgreSQL
docker exec library_postgres psql -U admin -d library_db -c "SELECT 1;"

# MongoDB
docker exec library_mongodb mongosh --eval "db.version()" --quiet

# Redis
docker exec library_redis redis-cli -a admin123 PING

# OpenSearch
curl http://localhost:9200/_cluster/health
```

## Connection Details for Development

### PostgreSQL

```yaml
Host: localhost
Port: 5432
Database: library_db
Username: admin
Password: admin123
```

**Connection Strings:**
```bash
# Standard
postgresql://admin:admin123@localhost:5432/library_db

# JDBC
jdbc:postgresql://localhost:5432/library_db
```

### MongoDB

```yaml
Host: localhost
Port: 27017
Database: library_db
Username: admin
Password: admin123
Auth Database: admin
```

**Connection String:**
```bash
mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
```

### Redis

```yaml
Host: localhost
Port: 6379
Password: admin123
```

**Connection String:**
```bash
redis://:admin123@localhost:6379
```

### OpenSearch

```yaml
Host: localhost
Port: 9200
Protocol: http
Security: disabled
```

**Connection String:**
```bash
http://localhost:9200
```

**Dashboards UI:**
```bash
http://localhost:5602
```

---

## Configuration Examples

### Spring Boot (application.yml)

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/library_db
    username: admin
    password: admin123
    driver-class-name: org.postgresql.Driver
  
  data:
    mongodb:
      uri: mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
    
    redis:
      host: localhost
      port: 6379
      password: admin123

# OpenSearch configuration (if using Spring Data OpenSearch)
opensearch:
  uris: http://localhost:9200
  username: # Not required (security disabled)
  password: # Not required (security disabled)
```

### Spring Boot (application.properties)

```properties
# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/library_db
spring.datasource.username=admin
spring.datasource.password=admin123
spring.datasource.driver-class-name=org.postgresql.Driver

# MongoDB
spring.data.mongodb.uri=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin

# Redis
spring.data.redis.host=localhost
spring.data.redis.port=6379
spring.data.redis.password=admin123

# OpenSearch
opensearch.uris=http://localhost:9200
```

### Node.js (.env)

```env
# PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=library_db
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin123
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db

# MongoDB
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
MONGO_HOST=localhost
MONGO_PORT=27017
MONGO_DB=library_db
MONGO_USER=admin
MONGO_PASSWORD=admin123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=admin123
REDIS_URL=redis://:admin123@localhost:6379

# OpenSearch
OPENSEARCH_URL=http://localhost:9200
OPENSEARCH_HOST=localhost
OPENSEARCH_PORT=9200
```

### Python (.env)

```env
# PostgreSQL
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=library_db
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin123

# MongoDB
MONGO_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
MONGO_HOST=localhost
MONGO_PORT=27017
MONGO_DB=library_db

# Redis
REDIS_URL=redis://:admin123@localhost:6379
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=admin123

# OpenSearch
OPENSEARCH_URL=http://localhost:9200
OPENSEARCH_HOST=localhost
OPENSEARCH_PORT=9200
```

### Go (.env)

```env
# PostgreSQL
POSTGRES_DSN=postgresql://admin:admin123@localhost:5432/library_db?sslmode=disable

# MongoDB
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin

# Redis
REDIS_ADDR=localhost:6379
REDIS_PASSWORD=admin123
REDIS_DB=0

# OpenSearch
OPENSEARCH_URL=http://localhost:9200
```

### Docker Compose (for your application)

If your application runs in Docker and needs to connect to these databases:

```yaml
version: '3.8'

services:
  your-app:
    build: .
    environment:
      # PostgreSQL
      POSTGRES_HOST: host.docker.internal  # Use this to connect from container to host
      POSTGRES_PORT: 5432
      POSTGRES_DB: library_db
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: admin123
      
      # MongoDB
      MONGODB_URI: mongodb://admin:admin123@host.docker.internal:27017/library_db?authSource=admin
      
      # Redis
      REDIS_HOST: host.docker.internal
      REDIS_PORT: 6379
      REDIS_PASSWORD: admin123
      
      # OpenSearch
      OPENSEARCH_URL: http://host.docker.internal:9200
    ports:
      - "8080:8080"
```

**Note:** Use `host.docker.internal` instead of `localhost` when connecting from a Docker container to services on the host machine.

---

## Troubleshooting

### Services not running

```bash
# Navigate to database directory
cd /Users/krishna.kishore/prep_folder/library_system

# Start services
docker-compose up -d

# Check status
docker-compose ps
```

### Connection refused errors

**Wait for services to be healthy:**

```bash
# Check if services are healthy
docker-compose ps

# Wait 30-60 seconds for services to fully start
sleep 30

# Retry your application
```

**Check if ports are accessible:**

```bash
# Test PostgreSQL
nc -zv localhost 5432

# Test MongoDB
nc -zv localhost 27017

# Test Redis
nc -zv localhost 6379

# Test OpenSearch
nc -zv localhost 9200
```

### Services are running but connection fails

**Verify credentials:**

```bash
# PostgreSQL
docker exec library_postgres psql -U admin -d library_db -c "SELECT current_database();"

# MongoDB
docker exec library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin --eval "db.version()"

# Redis
docker exec library_redis redis-cli -a admin123 PING

# OpenSearch
curl http://localhost:9200
```

### Reset databases (⚠️ WARNING: Deletes all data)

```bash
cd /Users/krishna.kishore/prep_folder/library_system

# Stop and remove all data
docker-compose down -v

# Start fresh
docker-compose up -d

# Wait for services to be ready
sleep 30
```

### View logs

```bash
cd /Users/krishna.kishore/prep_folder/library_system

# All services
docker-compose logs -f

# Specific service
docker-compose logs -f postgres
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f opensearch
```

---

## Retry Logic for Application Startup

### Spring Boot (application.yml)

Add retry logic for database connections:

```yaml
spring:
  datasource:
    hikari:
      connection-timeout: 30000
      initialization-fail-timeout: 60000
  
  data:
    mongodb:
      auto-index-creation: true
    redis:
      timeout: 10000

# Retry configuration
resilience4j:
  retry:
    instances:
      database:
        max-attempts: 5
        wait-duration: 2s
        enable-exponential-backoff: true
```

### Node.js (with retry logic)

```javascript
const { Pool } = require('pg');
const mongoose = require('mongoose');
const redis = require('redis');

// PostgreSQL with retry
async function connectPostgres(retries = 5, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        connectionTimeoutMillis: 10000,
      });
      await pool.query('SELECT 1');
      console.log('PostgreSQL connected');
      return pool;
    } catch (err) {
      console.log(`PostgreSQL connection attempt ${i + 1} failed:`, err.message);
      if (i < retries - 1) await new Promise(r => setTimeout(r, delay));
      else throw err;
    }
  }
}

// MongoDB with retry
async function connectMongo(retries = 5, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log('MongoDB connected');
      return;
    } catch (err) {
      console.log(`MongoDB connection attempt ${i + 1} failed:`, err.message);
      if (i < retries - 1) await new Promise(r => setTimeout(r, delay));
      else throw err;
    }
  }
}

// Redis with retry
async function connectRedis(retries = 5, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const client = redis.createClient({
        url: process.env.REDIS_URL,
        socket: { connectTimeout: 10000 }
      });
      await client.connect();
      console.log('Redis connected');
      return client;
    } catch (err) {
      console.log(`Redis connection attempt ${i + 1} failed:`, err.message);
      if (i < retries - 1) await new Promise(r => setTimeout(r, delay));
      else throw err;
    }
  }
}

// Initialize all connections
async function initDatabases() {
  const pg = await connectPostgres();
  await connectMongo();
  const redisClient = await connectRedis();
  
  return { pg, redisClient };
}

module.exports = { initDatabases };
```

### Python (with retry logic)

```python
import time
import psycopg2
from pymongo import MongoClient
import redis
from opensearchpy import OpenSearch

def connect_with_retry(connect_func, service_name, retries=5, delay=2):
    """Generic retry wrapper for database connections"""
    for i in range(retries):
        try:
            conn = connect_func()
            print(f"{service_name} connected successfully")
            return conn
        except Exception as e:
            print(f"{service_name} connection attempt {i + 1} failed: {e}")
            if i < retries - 1:
                time.sleep(delay)
            else:
                raise

# PostgreSQL
def connect_postgres():
    return psycopg2.connect(
        os.getenv('DATABASE_URL'),
        connect_timeout=10
    )

# MongoDB
def connect_mongo():
    client = MongoClient(
        os.getenv('MONGO_URI'),
        serverSelectionTimeoutMS=10000
    )
    client.admin.command('ping')  # Verify connection
    return client

# Redis
def connect_redis():
    client = redis.from_url(
        os.getenv('REDIS_URL'),
        socket_connect_timeout=10
    )
    client.ping()  # Verify connection
    return client

# OpenSearch
def connect_opensearch():
    client = OpenSearch(
        hosts=[os.getenv('OPENSEARCH_URL')],
        timeout=10
    )
    client.cluster.health()  # Verify connection
    return client

# Initialize all connections
def init_databases():
    pg = connect_with_retry(connect_postgres, "PostgreSQL")
    mongo = connect_with_retry(connect_mongo, "MongoDB")
    redis_client = connect_with_retry(connect_redis, "Redis")
    opensearch = connect_with_retry(connect_opensearch, "OpenSearch")
    
    return {
        'postgres': pg,
        'mongo': mongo,
        'redis': redis_client,
        'opensearch': opensearch
    }
```

---

## Database Management Commands

```bash
# Navigate to database directory
cd /Users/krishna.kishore/prep_folder/library_system

# Start all databases
docker-compose up -d

# Stop all databases
docker-compose down

# Restart a specific database
docker-compose restart postgres
docker-compose restart mongodb
docker-compose restart redis
docker-compose restart opensearch

# View status
docker-compose ps

# View logs
docker-compose logs -f [service_name]

# Execute commands in containers
docker exec -it library_postgres psql -U admin -d library_db
docker exec -it library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin
docker exec -it library_redis redis-cli -a admin123
```

---

## Creating Your Database Schema

### PostgreSQL

```bash
# Connect to PostgreSQL
docker exec -it library_postgres psql -U admin -d library_db

# Create your tables
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### MongoDB

```bash
# Connect to MongoDB
docker exec -it library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin

# Switch to your database
use library_db

# Create a collection
db.createCollection("users")

# Insert a document
db.users.insertOne({ username: "test", email: "test@example.com" })
```

---

## Important Notes

1. **Development Only**: These credentials are for development. Change them for production.
2. **Data Persistence**: Data persists in Docker volumes. Use `docker-compose down -v` to delete.
3. **Port Conflicts**: Ensure ports 5432, 27017, 6379, 9200, 5602 are not in use by other services.
4. **OpenSearch Security**: Security is disabled for easier development. Enable for production.
5. **Shared Databases**: All your projects can use these same database instances.

---

## Quick Reference

| Service | Port | Connection String |
|---------|------|-------------------|
| PostgreSQL | 5432 | `postgresql://admin:admin123@localhost:5432/library_db` |
| MongoDB | 27017 | `mongodb://admin:admin123@localhost:27017/library_db?authSource=admin` |
| Redis | 6379 | `redis://:admin123@localhost:6379` |
| OpenSearch | 9200 | `http://localhost:9200` |
| Dashboards | 5602 | `http://localhost:5602` |

---

**Database Location:** `/Users/krishna.kishore/prep_folder/library_system`

**Docker Compose File:** `/Users/krishna.kishore/prep_folder/library_system/docker-compose.yml`
