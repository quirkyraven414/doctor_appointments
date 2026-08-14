#!/bin/bash

echo "🚀 Starting Library Management System..."
echo ""
echo "This will start:"
echo "  - PostgreSQL database on port 5432"
echo "  - NestJS application on port 3000"
echo ""
echo "Building and starting containers..."
echo ""

docker-compose up --build

echo ""
echo "To stop: docker-compose down"
echo "To stop and remove data: docker-compose down -v"
