-- Create database if not exists
SELECT 'CREATE DATABASE doctor_appointment_dev'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'doctor_appointment_dev')\gexec

-- Connect to the database
\c doctor_appointment_dev;

-- Tables will be created by Sequelize sync on app startup
-- Seed data will be inserted after tables are created
