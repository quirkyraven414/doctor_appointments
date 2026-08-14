# Docker Services Summary

## ✅ All Services Running Successfully!

All four database/cache services are now running in Docker Desktop:

### 📊 Service Status

| Service | Container Name | Status | Port(s) |
|---------|---------------|--------|---------|
| PostgreSQL | `library_postgres` | ✅ Healthy | 5432 |
| MongoDB | `library_mongodb` | ✅ Healthy | 27017 |
| Redis | `library_redis` | ✅ Healthy | 6379 |
| OpenSearch | `library_opensearch` | ✅ Healthy | 9200, 9600 |
| OpenSearch Dashboards | `library_opensearch_dashboards` | ✅ Running | 5602 |

---

## 🔗 Quick Connection Links

### PostgreSQL
**Connection from localhost:**
```
Host: localhost
Port: 5432
Database: library_db
Username: admin
Password: admin123
```

**Connection String:**
```
postgresql://admin:admin123@localhost:5432/library_db
```

**JDBC URL:**
```
jdbc:postgresql://localhost:5432/library_db
```

---

### MongoDB
**Connection from localhost:**
```
Host: localhost
Port: 27017
Database: library_db
Username: admin
Password: admin123
```

**Connection String:**
```
mongodb://admin:admin123@localhost:27017/library_db?authSource=admin
```

**MongoDB Compass Connection String:**
```
mongodb://admin:admin123@localhost:27017/?authSource=admin
```

---

### Redis
**Connection from localhost:**
```
Host: localhost
Port: 6379
Password: admin123
```

**Connection String:**
```
redis://:admin123@localhost:6379
```

**Redis CLI Connection:**
```bash
docker exec -it library_redis redis-cli -a admin123
```

---

### OpenSearch
**Connection from localhost:**
```
Host: localhost
Port: 9200 (API), 9600 (Performance Analyzer)
Protocol: HTTP
Security: Disabled (for development ease)
```

**URL:**
```
http://localhost:9200
```

**Connection String:**
```
http://localhost:9200
```

**OpenSearch Dashboards (Web UI):**
```
URL: http://localhost:5602
Security: Disabled (no authentication required)
```

---

## 🐳 Docker Network Hostnames

When connecting from **within Docker containers** (same network), use these hostnames:

| Service | Hostname | Port |
|---------|----------|------|
| PostgreSQL | `library_postgres` | 5432 |
| MongoDB | `library_mongodb` | 27017 |
| Redis | `library_redis` | 6379 |
| OpenSearch | `library_opensearch` | 9200 |

**Network Name:** `library_system_library_network`

---

## 🛠️ Common Docker Commands

### View all running services:
```bash
docker-compose ps
```

### View logs for all services:
```bash
docker-compose logs -f
```

### View logs for a specific service:
```bash
docker-compose logs -f postgres
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f opensearch
```

### Stop all services:
```bash
docker-compose down
```

### Stop and remove all data (⚠️ WARNING: Deletes all data):
```bash
docker-compose down -v
```

### Restart a specific service:
```bash
docker-compose restart postgres
docker-compose restart mongodb
docker-compose restart redis
docker-compose restart opensearch
```

### Execute commands inside containers:
```bash
# PostgreSQL
docker exec -it library_postgres psql -U admin -d library_db

# MongoDB
docker exec -it library_mongodb mongosh -u admin -p admin123 --authenticationDatabase admin

# Redis
docker exec -it library_redis redis-cli -a admin123

# OpenSearch
docker exec -it library_opensearch curl -k -u admin:Admin@123 https://localhost:9200
```

---

## 📝 Testing Connections

### Test PostgreSQL:
```bash
docker exec library_postgres psql -U admin -d library_db -c "SELECT version();"
```

### Test MongoDB:
```bash
docker exec library_mongodb mongosh --eval "db.version()" --quiet
```

### Test Redis:
```bash
docker exec library_redis redis-cli -a admin123 PING
```

### Test OpenSearch:
```bash
curl http://localhost:9200/_cluster/health?pretty
```

---

## 📦 Data Persistence

All services use Docker volumes for data persistence:

- `library_system_postgres_data` - PostgreSQL data
- `library_system_mongodb_data` - MongoDB data
- `library_system_redis_data` - Redis data
- `library_system_opensearch_data` - OpenSearch data

Data persists even when containers are stopped. Only `docker-compose down -v` will delete the data.

---

## 🔐 Security Notes

**⚠️ IMPORTANT:** These credentials are for **development/testing only**. 

For production use:
1. Change all default passwords
2. Use environment variables for credentials
3. Enable SSL/TLS for all connections
4. Restrict network access
5. Use proper authentication mechanisms
6. Follow security best practices for each service

---

## 🎯 Next Steps

1. **Access OpenSearch Dashboards:** Open http://localhost:5602 in your browser
2. **Connect your application:** Use the connection strings provided above
3. **Create databases/collections:** Connect and create your schemas
4. **Monitor services:** Use `docker-compose logs -f` to monitor all services

---

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Redis Documentation](https://redis.io/documentation)
- [OpenSearch Documentation](https://opensearch.org/docs/)

---

**Generated on:** 2026-08-14
**Docker Compose File:** `docker-compose.yml`
**Detailed Connections:** See `DATABASE_CONNECTIONS.md`
