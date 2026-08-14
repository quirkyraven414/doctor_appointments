# 🚀 Quick Reference Card

## Connection Details (localhost)

### PostgreSQL
```
postgresql://admin:admin123@localhost:5432/library_db
```

### MongoDB
```
mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
```

### Redis
```
redis://:admin123@localhost:6379
```

### OpenSearch
```
http://localhost:9200
(Security disabled for development)
```

### OpenSearch Dashboards (UI)
```
http://localhost:5602
(No authentication required)
```

---

## Docker Network (from containers)

| Service | Hostname | Port |
|---------|----------|------|
| PostgreSQL | `library_postgres` | 5432 |
| MongoDB | `library_mongodb` | 27017 |
| Redis | `library_redis` | 6379 |
| OpenSearch | `library_opensearch` | 9200 |

---

## Quick Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View status
docker-compose ps

# View logs
docker-compose logs -f

# Test PostgreSQL
docker exec library_postgres psql -U admin -d library_db -c "SELECT 1;"

# Test MongoDB
docker exec library_mongodb mongosh --eval "db.version()" --quiet

# Test Redis
docker exec library_redis redis-cli -a admin123 PING

# Test OpenSearch
curl http://localhost:9200/_cluster/health
```

---

## Application Configuration Examples

### Spring Boot (application.yml)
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

opensearch:
  host: localhost
  port: 9200
  scheme: http
```

### Node.js (.env)
```env
# PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=library_db
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin123

# MongoDB
MONGODB_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=admin123

# OpenSearch
OPENSEARCH_HOST=localhost
OPENSEARCH_PORT=9200
OPENSEARCH_PROTOCOL=http
```

### Python (.env)
```env
# PostgreSQL
DATABASE_URL=postgresql://admin:admin123@localhost:5432/library_db

# MongoDB
MONGO_URI=mongodb://admin:admin123@localhost:27017/library_db?authSource=admin

# Redis
REDIS_URL=redis://:admin123@localhost:6379

# OpenSearch
OPENSEARCH_URL=http://localhost:9200
```

---

## 📁 Files Created

- `docker-compose.yml` - Docker Compose configuration
- `DATABASE_CONNECTIONS.md` - Detailed connection information
- `SERVICES_SUMMARY.md` - Complete service documentation
- `QUICK_REFERENCE.md` - This quick reference (you are here!)

---

**All services are running and ready to use! 🎉**
