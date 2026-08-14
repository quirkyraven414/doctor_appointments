#!/bin/bash

# Database Auto-Start Script
# Copy this script to your project and run it before starting your application

set -e

DB_DIR="/Users/krishna.kishore/prep_folder/library_system"
MAX_RETRIES=30
RETRY_DELAY=2

echo "🚀 Starting shared databases..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

# Navigate to database directory
if [ ! -d "$DB_DIR" ]; then
    echo "❌ Database directory not found: $DB_DIR"
    exit 1
fi

cd "$DB_DIR"

# Start databases
echo "📦 Starting database containers..."
docker-compose up -d

# Wait for services to be healthy
echo "⏳ Waiting for databases to be ready..."

check_postgres() {
    docker exec library_postgres pg_isready -U admin > /dev/null 2>&1
}

check_mongodb() {
    docker exec library_mongodb mongosh --eval "db.version()" --quiet > /dev/null 2>&1
}

check_redis() {
    docker exec library_redis redis-cli -a admin123 PING > /dev/null 2>&1
}

check_opensearch() {
    curl -s http://localhost:9200/_cluster/health > /dev/null 2>&1
}

# Wait for PostgreSQL
echo -n "  PostgreSQL: "
for i in $(seq 1 $MAX_RETRIES); do
    if check_postgres; then
        echo "✅ Ready"
        break
    fi
    if [ $i -eq $MAX_RETRIES ]; then
        echo "❌ Failed to start"
        docker-compose logs postgres
        exit 1
    fi
    sleep $RETRY_DELAY
done

# Wait for MongoDB
echo -n "  MongoDB: "
for i in $(seq 1 $MAX_RETRIES); do
    if check_mongodb; then
        echo "✅ Ready"
        break
    fi
    if [ $i -eq $MAX_RETRIES ]; then
        echo "❌ Failed to start"
        docker-compose logs mongodb
        exit 1
    fi
    sleep $RETRY_DELAY
done

# Wait for Redis
echo -n "  Redis: "
for i in $(seq 1 $MAX_RETRIES); do
    if check_redis; then
        echo "✅ Ready"
        break
    fi
    if [ $i -eq $MAX_RETRIES ]; then
        echo "❌ Failed to start"
        docker-compose logs redis
        exit 1
    fi
    sleep $RETRY_DELAY
done

# Wait for OpenSearch
echo -n "  OpenSearch: "
for i in $(seq 1 $MAX_RETRIES); do
    if check_opensearch; then
        echo "✅ Ready"
        break
    fi
    if [ $i -eq $MAX_RETRIES ]; then
        echo "❌ Failed to start"
        docker-compose logs opensearch
        exit 1
    fi
    sleep $RETRY_DELAY
done

echo ""
echo "✨ All databases are ready!"
echo ""
echo "📊 Connection Details:"
echo "  PostgreSQL: postgresql://admin:admin123@localhost:5432/library_db"
echo "  MongoDB:    mongodb://admin:admin123@localhost:27017/library_db?authSource=admin"
echo "  Redis:      redis://:admin123@localhost:6379"
echo "  OpenSearch: http://localhost:9200"
echo "  Dashboards: http://localhost:5602"
echo ""
echo "🎯 You can now start your application!"
