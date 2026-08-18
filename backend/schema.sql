-- ==========================================================
-- Pawsitive AI & Backoffice MySQL Schema
-- Database: pawsitive_db
-- Character Set: utf8mb4 / utf8mb4_unicode_ci
-- ==========================================================

CREATE DATABASE IF NOT EXISTS pawsitive_db 
  CHARACTER SET utf8mb4 
  COLLATE utf8mb4_unicode_ci;

USE pawsitive_db;

-- 1. Users & Roles (보호자, 수의사, 관리자)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(60) NOT NULL,
    phone VARCHAR(30) NULL,
    role ENUM('USER', 'VET', 'ADMIN', 'SUPER_ADMIN') NOT NULL DEFAULT 'USER',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_role (role),
    INDEX idx_users_email (email)
) ENGINE=InnoDB;

-- 2. Pet Profiles (반려견 프로필)
CREATE TABLE IF NOT EXISTS pet_profiles (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(60) NOT NULL,
    breed VARCHAR(80) NOT NULL,
    birth_date DATE NULL,
    age_years INT UNSIGNED NOT NULL DEFAULT 1,
    gender ENUM('MALE', 'FEMALE', 'NEUTERED_MALE', 'NEUTERED_FEMALE') NOT NULL DEFAULT 'NEUTERED_MALE',
    weight_kg DECIMAL(5, 2) NOT NULL DEFAULT 10.00,
    target_weight_kg DECIMAL(5, 2) NULL,
    avatar_url VARCHAR(500) NULL,
    medical_notes TEXT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_pet_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    INDEX idx_pet_user (user_id)
) ENGINE=InnoDB;

-- 3. AI Vision Scans (AI 사진 건강 진단 이력)
CREATE TABLE IF NOT EXISTS ai_vision_scans (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pet_id BIGINT UNSIGNED NOT NULL,
    body_part ENUM('SKIN', 'EYE', 'TEETH', 'EAR', 'OTHER') NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    symptoms_note TEXT NULL,
    severity ENUM('LOW', 'MEDIUM', 'HIGH') NOT NULL DEFAULT 'LOW',
    confidence_score DECIMAL(4, 2) NOT NULL DEFAULT 0.90,
    ai_summary TEXT NOT NULL,
    suggested_action TEXT NULL,
    vet_reviewed BOOLEAN NOT NULL DEFAULT FALSE,
    vet_reviewed_by BIGINT UNSIGNED NULL,
    vet_review_notes TEXT NULL,
    vet_reviewed_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_scan_pet FOREIGN KEY (pet_id) REFERENCES pet_profiles (id) ON DELETE CASCADE,
    CONSTRAINT fk_scan_vet FOREIGN KEY (vet_reviewed_by) REFERENCES users (id) ON DELETE SET NULL,
    INDEX idx_scan_pet (pet_id),
    INDEX idx_scan_severity (severity),
    INDEX idx_scan_vet_reviewed (vet_reviewed)
) ENGINE=InnoDB;

-- 4. Health Logs (일일 케어 & 건강 일기)
CREATE TABLE IF NOT EXISTS health_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pet_id BIGINT UNSIGNED NOT NULL,
    category ENUM('FOOD', 'WALK', 'MEDICATION', 'BOWEL', 'WEIGHT', 'GENERAL') NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NULL,
    metric_value VARCHAR(60) NULL,
    status_tag VARCHAR(50) NULL,
    recorded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_log_pet FOREIGN KEY (pet_id) REFERENCES pet_profiles (id) ON DELETE CASCADE,
    INDEX idx_log_pet_category (pet_id, category),
    INDEX idx_log_recorded_at (recorded_at)
) ENGINE=InnoDB;

-- 5. Supplies & Depletion (소모품 재고 및 AI 소진 예측)
CREATE TABLE IF NOT EXISTS supplies (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pet_id BIGINT UNSIGNED NOT NULL,
    category ENUM('FOOD', 'PAD', 'MEDICATION', 'TREAT', 'OTHER') NOT NULL,
    name VARCHAR(120) NOT NULL,
    total_quantity DECIMAL(8, 2) NOT NULL,
    current_quantity DECIMAL(8, 2) NOT NULL,
    daily_consumption DECIMAL(8, 2) NOT NULL,
    unit VARCHAR(30) NOT NULL DEFAULT '개',
    price_krw INT UNSIGNED NOT NULL DEFAULT 0,
    purchase_url VARCHAR(500) NULL,
    image_url VARCHAR(500) NULL,
    estimated_depletion_days INT NOT NULL DEFAULT 14,
    depletion_date DATE NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_supply_pet FOREIGN KEY (pet_id) REFERENCES pet_profiles (id) ON DELETE CASCADE,
    INDEX idx_supply_pet (pet_id),
    INDEX idx_supply_depletion (estimated_depletion_days)
) ENGINE=InnoDB;

-- 6. Vet Consultations & Hospital Bookings (수의사 상담 및 병원 예약)
CREATE TABLE IF NOT EXISTS vet_consultations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pet_id BIGINT UNSIGNED NOT NULL,
    scan_id BIGINT UNSIGNED NULL,
    assigned_vet_id BIGINT UNSIGNED NULL,
    type ENUM('ONLINE_CONSULT', 'HOSPITAL_BOOKING') NOT NULL DEFAULT 'ONLINE_CONSULT',
    status ENUM('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    symptoms_detail TEXT NOT NULL,
    vet_response TEXT NULL,
    hospital_name VARCHAR(120) NULL,
    hospital_address VARCHAR(200) NULL,
    booked_datetime DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_consult_pet FOREIGN KEY (pet_id) REFERENCES pet_profiles (id) ON DELETE CASCADE,
    CONSTRAINT fk_consult_scan FOREIGN KEY (scan_id) REFERENCES ai_vision_scans (id) ON DELETE SET NULL,
    CONSTRAINT fk_consult_vet FOREIGN KEY (assigned_vet_id) REFERENCES users (id) ON DELETE SET NULL,
    INDEX idx_consult_status (status),
    INDEX idx_consult_type (type)
) ENGINE=InnoDB;

-- 7. Admin Audit Logs (백오피스 관리자 작업 감사 로그)
CREATE TABLE IF NOT EXISTS admin_audit_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    admin_user_id BIGINT UNSIGNED NOT NULL,
    action VARCHAR(100) NOT NULL,
    target_resource VARCHAR(60) NOT NULL,
    target_id BIGINT UNSIGNED NULL,
    details JSON NULL,
    ip_address VARCHAR(45) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_audit_admin FOREIGN KEY (admin_user_id) REFERENCES users (id) ON DELETE CASCADE,
    INDEX idx_audit_admin (admin_user_id),
    INDEX idx_audit_created (created_at)
) ENGINE=InnoDB;

-- ==========================================================
-- Sample Fixtures (초기 시드 데이터)
-- ==========================================================

-- Admin & Vet User
INSERT INTO users (id, email, password_hash, name, phone, role) VALUES
(1, 'admin@pawsitive.ai', 'pbkdf2:sha256:600000$admin_hash_sample', '총괄관리자', '010-1234-5678', 'SUPER_ADMIN'),
(2, 'vet.sarah@pawsitive.ai', 'pbkdf2:sha256:600000$vet_hash_sample', 'Dr. Sarah Jenkins', '010-9876-5432', 'VET'),
(3, 'guardian@pawsitive.ai', 'pbkdf2:sha256:600000$user_hash_sample', '김보호', '010-5555-4444', 'USER')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Pet Profile
INSERT INTO pet_profiles (id, user_id, name, breed, birth_date, age_years, gender, weight_kg, target_weight_kg, avatar_url) VALUES
(1, 3, '버디 (Buddy)', '골든 리트리버', '2023-04-15', 3, 'NEUTERED_MALE', 32.40, 31.00, 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&auto=format&fit=crop&q=80')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- AI Scan
INSERT INTO ai_vision_scans (id, pet_id, body_part, image_url, symptoms_note, severity, confidence_score, ai_summary, suggested_action, vet_reviewed) VALUES
(1, 1, 'SKIN', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=80', '배 부위 긁음 및 미세 홍반', 'LOW', 0.94, '경미한 표재성 습진 및 피부 건조 소견. 염증 징후는 낮음.', '미온수 목욕 및 약용 보습 스프레이 도포 권장', TRUE)
ON DUPLICATE KEY UPDATE ai_summary=VALUES(ai_summary);

-- Supplies
INSERT INTO supplies (id, pet_id, category, name, total_quantity, current_quantity, daily_consumption, unit, price_krw, estimated_depletion_days, depletion_date) VALUES
(1, 1, 'FOOD', '로얄캐닌 골든리트리버 어덜트 12kg', 12.00, 2.40, 0.40, 'kg', 89000, 6, DATE_ADD(CURRENT_DATE, INTERVAL 6 DAY)),
(2, 1, 'PAD', '대형견용 프리미엄 절약형 배변패드 50매', 50.00, 8.00, 2.00, '매', 23900, 4, DATE_ADD(CURRENT_DATE, INTERVAL 4 DAY)),
(3, 1, 'MEDICATION', '넥스가드 스펙트라 (심장사상충/외부구충) 1박스', 6.00, 4.00, 0.03, '정', 68000, 30, DATE_ADD(CURRENT_DATE, INTERVAL 30 DAY))
ON DUPLICATE KEY UPDATE current_quantity=VALUES(current_quantity);
