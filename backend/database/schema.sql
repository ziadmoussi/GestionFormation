-- 1. Create and Select Database
CREATE DATABASE IF NOT EXISTS gestion_formations;
USE gestion_formations;

-- 2. Create Tables
CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role_id INT NOT NULL,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS formateurs (
    user_id INT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    skills TEXT,
    remarks TEXT,
    FOREIGN KEY (user_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS entreprises (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    phone VARCHAR(20),
    email VARCHAR(255),
    url VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS formations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    hours INT,
    cost DECIMAL(10, 2),
    objectives TEXT,
    program TEXT,
    city VARCHAR(100)
);

-- 3. Seed Initial Data

-- Roles
INSERT IGNORE INTO roles (id, name) VALUES 
(1, 'Admin'), 
(2, 'Assistant'), 
(3, 'Formateur');

-- Admin User (Password: admin123)
-- We check if admin exists to avoid duplication errors on re-runs if using straight INSERT, 
-- but INSERT IGNORE on unique email works well.
INSERT IGNORE INTO utilisateurs (id, email, password, role_id) VALUES 
(1, 'admin@example.com', '$2b$10$rou/Gm0GPCFZNzAkNpYlTuosf56UaUpxLpsxCQH3RBpmLxHAuxJUi', 1);
