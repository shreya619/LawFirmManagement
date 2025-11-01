-- LawFirmPro Database Schema

CREATE DATABASE IF NOT EXISTS lawfirm_db;
USE lawfirm_db;

-- Users table for authentication and staff management
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    full_name VARCHAR(100),
    role ENUM('ADMIN', 'STAFF', 'PARALEGAL') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Clients table
CREATE TABLE clients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cases table
CREATE TABLE cases (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    case_number VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    status ENUM('OPEN', 'IN_PROGRESS', 'CLOSED', 'PENDING') DEFAULT 'OPEN',
    client_id BIGINT,
    assigned_staff_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_staff_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Insert sample data
INSERT INTO users (username, password, email, full_name, role) VALUES
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@lawfirm.com', 'System Administrator', 'ADMIN'),
('john.doe', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'john.doe@lawfirm.com', 'John Doe', 'STAFF'),
('jane.smith', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'jane.smith@lawfirm.com', 'Jane Smith', 'PARALEGAL');

INSERT INTO clients (first_name, last_name, email, phone, address) VALUES
('Michael', 'Johnson', 'michael.johnson@email.com', '555-0101', '123 Main St, City, State 12345'),
('Sarah', 'Williams', 'sarah.williams@email.com', '555-0102', '456 Oak Ave, City, State 12345'),
('Robert', 'Brown', 'robert.brown@email.com', '555-0103', '789 Pine Rd, City, State 12345');

INSERT INTO cases (case_number, title, description, status, client_id, assigned_staff_id) VALUES
('CASE-2024-001', 'Contract Dispute Resolution', 'Commercial contract dispute between parties regarding service delivery terms', 'OPEN', 1, 2),
('CASE-2024-002', 'Personal Injury Claim', 'Motor vehicle accident resulting in personal injury claim', 'IN_PROGRESS', 2, 2),
('CASE-2024-003', 'Estate Planning', 'Comprehensive estate planning including will and trust setup', 'PENDING', 3, 3);