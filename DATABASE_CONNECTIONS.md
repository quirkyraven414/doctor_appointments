# Database & Services Connection Details

## PostgreSQL
- **Host**: `localhost` (or `library_postgres` from within Docker network)
- **Port**: `5432`
- **Database**: `library_db`
- **Username**: `admin`
- **Password**: `admin123`
- **Connection String**: `postgresql://admin:admin123@localhost:5432/library_db`
- **JDBC URL**: `jdbc:postgresql://localhost:5432/library_db`

### Connection Example (psql):
```bash
psql -h localhost -p 5432 -U admin -d library_db
```

---

## MongoDB
- **Host**: `localhost` (or `library_mongodb` from within Docker network)
- **Port**: `27017`
- **Database**: `library_db`
- **Username**: `admin`
- **Password**: `admin123`
- **Connection String**: `mongodb://admin:admin123@localhost:27017/library_db?authSource=admin`

### Connection Example (mongosh):
```bash
mongosh "mongodb://admin:admin123@localhost:27017/library_db?authSource=admin"
```

---

## Redis
- **Host**: `localhost` (or `library_redis` from within Docker network)
- **Port**: `6379`
- **Password**: `admin123`
- **Connection String**: `redis://:admin123@localhost:6379`

### Connection Example (redis-cli):
```bash
redis-cli -h localhost -p 6379 -a admin123
```

---

## OpenSearch
- **Host**: `localhost` (or `library_opensearch` from within Docker network)
- **Port**: `9200` (API), `9600` (Performance Analyzer)
- **URL**: `http://localhost:9200`
- **Security**: Disabled (for development ease)
- **Connection String**: `http://localhost:9200`

### Connection Example (curl):
```bash
curl http://localhost:9200
```

### OpenSearch Dashboards (UI):
- **URL**: `http://localhost:5602`
- **Security**: Disabled (no authentication required)

---

## Docker Commands

### Start all services:
```bash
docker-compose up -d
```

### Stop all services:
```bash
docker-compose down
```

### Stop and remove volumes (WARNING: This deletes all data):
```bash
docker-compose down -v
```

### View logs:
```bash
docker-compose logs -f
```

### View specific service logs:
```bash
docker-compose logs -f postgres
docker-compose logs -f mongodb
docker-compose logs -f redis
docker-compose logs -f opensearch
```

### Check service status:
```bash
docker-compose ps
```

---

## Network Information
All services are connected via the `library_network` Docker bridge network.

From within the Docker network (e.g., from another container), use these hostnames:
- PostgreSQL: `library_postgres:5432`
- MongoDB: `library_mongodb:27017`
- Redis: `library_redis:6379`
- OpenSearch: `library_opensearch:9200`

---

## Health Checks
All services include health checks. You can verify they're healthy with:
```bash
docker-compose ps
```

Look for "healthy" status in the State column.
