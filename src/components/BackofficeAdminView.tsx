import React, { useState } from 'react';
import JSZip from 'jszip';
import { 
  ShieldCheck, 
  Database, 
  Server, 
  Stethoscope, 
  Package, 
  Calendar, 
  Code, 
  Check, 
  Send, 
  Download,
  Copy,
  FolderArchive,
  FileCode,
  FolderTree,
  CheckCircle2
} from 'lucide-react';
import { AIScanRecord, SupplyItem } from '../types';

interface BackofficeAdminViewProps {
  scans: AIScanRecord[];
  supplies: SupplyItem[];
  onReviewScan?: (scanId: string, notes: string) => void;
}

interface BackendFile {
  path: string;
  category: 'Root / Config' | 'Models (ORM)' | 'Routes (API)' | 'Database & Docs';
  lang: string;
  content: string;
}

const BACKEND_FILES: BackendFile[] = [
  {
    path: 'app.py',
    category: 'Root / Config',
    lang: 'python',
    content: `import os
from flask import Flask, jsonify
from flask_cors import CORS
from .config import config_by_name
from .models import db

def create_app(config_name=None):
    if not config_name:
        config_name = os.environ.get('FLASK_ENV', 'default')

    app = Flask(__name__)
    app.config.from_object(config_by_name[config_name])

    # Enable CORS for frontend communication
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize SQLAlchemy
    db.init_app(app)

    # Register Blueprints
    from .routes import auth_bp, pet_bp, scan_bp, health_bp, supply_bp, admin_bp
    app.register_blueprint(auth_bp)
    app.register_blueprint(pet_bp)
    app.register_blueprint(scan_bp)
    app.register_blueprint(health_bp)
    app.register_blueprint(supply_bp)
    app.register_blueprint(admin_bp)

    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'ok',
            'service': 'Pawsitive AI Flask Backend',
            'database': 'MySQL (SQLAlchemy ORM)'
        })

    with app.app_context():
        try:
            db.create_all()
        except Exception as e:
            print(f"Database init notice: {e}")

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)`
  },
  {
    path: 'config.py',
    category: 'Root / Config',
    lang: 'python',
    content: `import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'pawsitive-ai-secret-key-2026')
    
    MYSQL_USER = os.environ.get('MYSQL_USER', 'pawsitive_user')
    MYSQL_PASSWORD = os.environ.get('MYSQL_PASSWORD', 'pawsitive_password')
    MYSQL_HOST = os.environ.get('MYSQL_HOST', 'localhost')
    MYSQL_PORT = os.environ.get('MYSQL_PORT', '3306')
    MYSQL_DATABASE = os.environ.get('MYSQL_DATABASE', 'pawsitive_db')

    DEFAULT_DB_URI = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}?charset=utf8mb4"
    
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL', DEFAULT_DB_URI)
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_recycle": 280,
        "pool_pre_ping": True,
    }
    GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', '')

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

config_by_name = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}`
  },
  {
    path: 'requirements.txt',
    category: 'Root / Config',
    lang: 'text',
    content: `Flask>=3.0.0
Flask-SQLAlchemy>=3.1.0
Flask-Cors>=4.0.0
PyMySQL>=1.1.0
cryptography>=42.0.0
python-dotenv>=1.0.0
google-genai>=2.4.0
marshmallow>=3.20.0`
  },
  {
    path: 'seed.py',
    category: 'Database & Docs',
    lang: 'python',
    content: `from datetime import datetime
from app import create_app
from models import db, User, PetProfile, AiVisionScan, HealthLog, Supply, VetConsultation

def seed_database():
    app = create_app('development')
    with app.app_context():
        print("🌱 Seeding MySQL Database...")
        db.create_all()

        if not User.query.filter_by(email='admin@pawsitive.ai').first():
            admin = User(
                email='admin@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$admin_hash_sample',
                name='총괄 관리자',
                role='SUPER_ADMIN'
            )
            vet = User(
                email='vet.sarah@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$vet_hash_sample',
                name='Dr. Sarah Jenkins',
                role='VET'
            )
            guardian = User(
                email='guardian@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$user_hash_sample',
                name='김보호',
                role='USER'
            )
            db.session.add_all([admin, vet, guardian])
            db.session.commit()
            print("✓ Users seeded")

        guardian = User.query.filter_by(email='guardian@pawsitive.ai').first()
        if guardian and not PetProfile.query.filter_by(name='버디 (Buddy)').first():
            pet = PetProfile(
                user_id=guardian.id,
                name='버디 (Buddy)',
                breed='골든 리트리버',
                age_years=3,
                gender='NEUTERED_MALE',
                weight_kg=32.40,
                target_weight_kg=31.00,
                avatar_url='https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&auto=format&fit=crop&q=80'
            )
            db.session.add(pet)
            db.session.commit()
            print("✓ Pet profile seeded")

            scan = AiVisionScan(
                pet_id=pet.id,
                body_part='SKIN',
                image_url='https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=80',
                symptoms_note='배 부위 긁음 및 미세 홍반',
                severity='LOW',
                confidence_score=0.94,
                ai_summary='경미한 표재성 습진 및 피부 건조 소견. 염증 징후는 낮음.',
                suggested_action='미온수 목욕 및 약용 보습 스프레이 도포 권장',
                vet_reviewed=True
            )
            db.session.add(scan)

            s1 = Supply(
                pet_id=pet.id,
                category='FOOD',
                name='로얄캐닌 골든리트리버 어덜트 12kg',
                total_quantity=12.00,
                current_quantity=2.40,
                daily_consumption=0.40,
                unit='kg',
                price_krw=89000
            )
            s1.calculate_depletion()
            db.session.add(s1)
            db.session.commit()
            print("✓ Seed completed!")

if __name__ == '__main__':
    seed_database()`
  },
  {
    path: 'schema.sql',
    category: 'Database & Docs',
    lang: 'sql',
    content: `-- Pawsitive AI & Backoffice MySQL Schema DDL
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

-- 6. Vet Consultations & Hospital Bookings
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
    INDEX idx_consult_status (status)
) ENGINE=InnoDB;`
  },
  {
    path: 'models/user.py',
    category: 'Models (ORM)',
    lang: 'python',
    content: `from datetime import datetime
from . import db

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    name = db.Column(db.String(60), nullable=False)
    phone = db.Column(db.String(30), nullable=True)
    role = db.Column(db.Enum('USER', 'VET', 'ADMIN', 'SUPER_ADMIN'), nullable=False, default='USER', index=True)
    is_active = db.Column(db.Boolean, nullable=False, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    pets = db.relationship('PetProfile', backref='owner', lazy=True, cascade='all, delete-orphan')
    audit_logs = db.relationship('AdminAuditLog', backref='admin_user', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'name': self.name,
            'phone': self.phone,
            'role': self.role,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }`
  },
  {
    path: 'models/pet.py',
    category: 'Models (ORM)',
    lang: 'python',
    content: `from datetime import datetime
from . import db

class PetProfile(db.Model):
    __tablename__ = 'pet_profiles'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    name = db.Column(db.String(60), nullable=False)
    breed = db.Column(db.String(80), nullable=False)
    birth_date = db.Column(db.Date, nullable=True)
    age_years = db.Column(db.Integer, nullable=False, default=1)
    gender = db.Column(db.Enum('MALE', 'FEMALE', 'NEUTERED_MALE', 'NEUTERED_FEMALE'), nullable=False, default='NEUTERED_MALE')
    weight_kg = db.Column(db.Numeric(5, 2), nullable=False, default=10.00)
    target_weight_kg = db.Column(db.Numeric(5, 2), nullable=True)
    avatar_url = db.Column(db.String(500), nullable=True)
    medical_notes = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    scans = db.relationship('AiVisionScan', backref='pet', lazy=True, cascade='all, delete-orphan')
    health_logs = db.relationship('HealthLog', backref='pet', lazy=True, cascade='all, delete-orphan')
    supplies = db.relationship('Supply', backref='pet', lazy=True, cascade='all, delete-orphan')
    consultations = db.relationship('VetConsultation', backref='pet', lazy=True, cascade='all, delete-orphan')

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'breed': self.breed,
            'birth_date': self.birth_date.isoformat() if self.birth_date else None,
            'age_years': self.age_years,
            'gender': self.gender,
            'weight_kg': float(self.weight_kg) if self.weight_kg is not None else 0.0,
            'target_weight_kg': float(self.target_weight_kg) if self.target_weight_kg is not None else None,
            'avatar_url': self.avatar_url,
            'medical_notes': self.medical_notes,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }`
  },
  {
    path: 'models/scan.py',
    category: 'Models (ORM)',
    lang: 'python',
    content: `from datetime import datetime
from . import db

class AiVisionScan(db.Model):
    __tablename__ = 'ai_vision_scans'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    pet_id = db.Column(db.BigInteger, db.ForeignKey('pet_profiles.id', ondelete='CASCADE'), nullable=False, index=True)
    body_part = db.Column(db.Enum('SKIN', 'EYE', 'TEETH', 'EAR', 'OTHER'), nullable=False)
    image_url = db.Column(db.String(500), nullable=False)
    symptoms_note = db.Column(db.Text, nullable=True)
    severity = db.Column(db.Enum('LOW', 'MEDIUM', 'HIGH'), nullable=False, default='LOW', index=True)
    confidence_score = db.Column(db.Numeric(4, 2), nullable=False, default=0.90)
    ai_summary = db.Column(db.Text, nullable=False)
    suggested_action = db.Column(db.Text, nullable=True)
    
    # Vet Review Fields
    vet_reviewed = db.Column(db.Boolean, nullable=False, default=False, index=True)
    vet_reviewed_by = db.Column(db.BigInteger, db.ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    vet_review_notes = db.Column(db.Text, nullable=True)
    vet_reviewed_at = db.Column(db.DateTime, nullable=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'body_part': self.body_part,
            'image_url': self.image_url,
            'symptoms_note': self.symptoms_note,
            'severity': self.severity,
            'confidence_score': float(self.confidence_score) if self.confidence_score else 0.9,
            'ai_summary': self.ai_summary,
            'suggested_action': self.suggested_action,
            'vet_reviewed': self.vet_reviewed,
            'vet_reviewed_by': self.vet_reviewed_by,
            'vet_review_notes': self.vet_review_notes,
            'vet_reviewed_at': self.vet_reviewed_at.isoformat() if self.vet_reviewed_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }`
  },
  {
    path: 'models/supply.py',
    category: 'Models (ORM)',
    lang: 'python',
    content: `from datetime import datetime, timedelta
from . import db

class Supply(db.Model):
    __tablename__ = 'supplies'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    pet_id = db.Column(db.BigInteger, db.ForeignKey('pet_profiles.id', ondelete='CASCADE'), nullable=False, index=True)
    category = db.Column(db.Enum('FOOD', 'PAD', 'MEDICATION', 'TREAT', 'OTHER'), nullable=False)
    name = db.Column(db.String(120), nullable=False)
    total_quantity = db.Column(db.Numeric(8, 2), nullable=False)
    current_quantity = db.Column(db.Numeric(8, 2), nullable=False)
    daily_consumption = db.Column(db.Numeric(8, 2), nullable=False)
    unit = db.Column(db.String(30), nullable=False, default='개')
    price_krw = db.Column(db.Integer, nullable=False, default=0)
    purchase_url = db.Column(db.String(500), nullable=True)
    image_url = db.Column(db.String(500), nullable=True)
    estimated_depletion_days = db.Column(db.Integer, nullable=False, default=14, index=True)
    depletion_date = db.Column(db.Date, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    def calculate_depletion(self):
        if self.daily_consumption and float(self.daily_consumption) > 0:
            days = int(float(self.current_quantity) / float(self.daily_consumption))
            self.estimated_depletion_days = max(0, days)
            self.depletion_date = (datetime.utcnow() + timedelta(days=self.estimated_depletion_days)).date()

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'category': self.category,
            'name': self.name,
            'total_quantity': float(self.total_quantity) if self.total_quantity is not None else 0.0,
            'current_quantity': float(self.current_quantity) if self.current_quantity is not None else 0.0,
            'daily_consumption': float(self.daily_consumption) if self.daily_consumption is not None else 0.0,
            'unit': self.unit,
            'price_krw': self.price_krw,
            'estimated_depletion_days': self.estimated_depletion_days,
            'depletion_date': self.depletion_date.isoformat() if self.depletion_date else None,
            'purchase_url': self.purchase_url,
            'image_url': self.image_url
        }`
  },
  {
    path: 'routes/admin.py',
    category: 'Routes (API)',
    lang: 'python',
    content: `from datetime import datetime
from flask import Blueprint, request, jsonify
from ..models import (
    db, User, PetProfile, AiVisionScan, HealthLog, Supply, VetConsultation, AdminAuditLog
)

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

def log_admin_action(admin_id, action, resource, target_id=None, details=None):
    try:
        log = AdminAuditLog(
            admin_user_id=admin_id,
            action=action,
            target_resource=resource,
            target_id=target_id,
            details=details,
            ip_address=request.remote_addr
        )
        db.session.add(log)
        db.session.commit()
    except Exception as e:
        print(f"Failed to log admin action: {e}")

@admin_bp.route('/overview', methods=['GET'])
def backoffice_overview():
    """Returns real-time KPI metrics for Backoffice Admin"""
    total_pets = PetProfile.query.count()
    total_users = User.query.count()
    total_scans = AiVisionScan.query.count()
    pending_vet_reviews = AiVisionScan.query.filter_by(vet_reviewed=False).count()
    high_severity_scans = AiVisionScan.query.filter_by(severity='HIGH').count()
    pending_consultations = VetConsultation.query.filter_by(status='PENDING').count()
    low_supplies = Supply.query.filter(Supply.estimated_depletion_days <= 5).count()

    return jsonify({
        'overview': {
            'total_pets': total_pets,
            'total_users': total_users,
            'total_scans': total_scans,
            'pending_vet_reviews': pending_vet_reviews,
            'high_severity_scans': high_severity_scans,
            'pending_consultations': pending_consultations,
            'low_supplies': low_supplies,
            'server_time': datetime.utcnow().isoformat()
        }
    })

@admin_bp.route('/scans', methods=['GET'])
def admin_list_scans():
    severity = request.args.get('severity')
    vet_reviewed = request.args.get('vet_reviewed')
    
    query = AiVisionScan.query
    if severity:
        query = query.filter_by(severity=severity)
    if vet_reviewed is not None:
        is_rev = vet_reviewed.lower() in ['true', '1']
        query = query.filter_by(vet_reviewed=is_rev)

    scans = query.order_by(AiVisionScan.created_at.desc()).all()
    return jsonify({'scans': [s.to_dict() for s in scans]})

@admin_bp.route('/scans/<int:scan_id>/review', methods=['PUT', 'POST'])
def admin_review_scan(scan_id):
    scan = AiVisionScan.query.get_or_404(scan_id)
    data = request.get_json() or {}
    admin_id = data.get('admin_user_id', 1)
    notes = data.get('vet_review_notes', '수의사 검토 완료: 특이 소견 없음.')

    scan.vet_reviewed = True
    scan.vet_reviewed_by = admin_id
    scan.vet_review_notes = notes
    scan.vet_reviewed_at = datetime.utcnow()
    
    db.session.commit()
    log_admin_action(admin_id, 'REVIEW_AI_SCAN', 'ai_vision_scans', scan.id, {'notes': notes})
    return jsonify({'message': 'Scan review registered successfully', 'scan': scan.to_dict()})`
  },
  {
    path: 'routes/pet.py',
    category: 'Routes (API)',
    lang: 'python',
    content: `from flask import Blueprint, request, jsonify
from ..models import db, PetProfile, User

pet_bp = Blueprint('pet', __name__, url_prefix='/api/pets')

@pet_bp.route('', methods=['GET'])
def list_pets():
    user_id = request.args.get('user_id', type=int)
    query = PetProfile.query
    if user_id:
        query = query.filter_by(user_id=user_id)
    pets = query.all()
    return jsonify({'pets': [p.to_dict() for p in pets]})

@pet_bp.route('/<int:pet_id>', methods=['GET'])
def get_pet(pet_id):
    pet = PetProfile.query.get_or_404(pet_id)
    return jsonify({'pet': pet.to_dict()})

@pet_bp.route('', methods=['POST'])
def create_pet():
    data = request.get_json() or {}
    user_id = data.get('user_id', 1)
    
    user = User.query.get(user_id)
    if not user:
        user = User(email=f"user_{user_id}@pawsitive.ai", password_hash='hash', name='반려인', role='USER')
        db.session.add(user)
        db.session.flush()

    pet = PetProfile(
        user_id=user.id,
        name=data.get('name', '반려견'),
        breed=data.get('breed', '믹스견'),
        age_years=data.get('age_years', 2),
        gender=data.get('gender', 'NEUTERED_MALE'),
        weight_kg=data.get('weight_kg', 10.0),
        target_weight_kg=data.get('target_weight_kg'),
        avatar_url=data.get('avatar_url')
    )
    db.session.add(pet)
    db.session.commit()
    return jsonify({'pet': pet.to_dict()}), 201`
  },
  {
    path: 'routes/scan.py',
    category: 'Routes (API)',
    lang: 'python',
    content: `from flask import Blueprint, request, jsonify
from ..models import db, AiVisionScan, PetProfile

scan_bp = Blueprint('scan', __name__, url_prefix='/api/scans')

@scan_bp.route('', methods=['GET'])
def list_scans():
    pet_id = request.args.get('pet_id', type=int)
    query = AiVisionScan.query
    if pet_id:
        query = query.filter_by(pet_id=pet_id)
    scans = query.order_by(AiVisionScan.created_at.desc()).all()
    return jsonify({'scans': [s.to_dict() for s in scans]})

@scan_bp.route('', methods=['POST'])
def create_scan():
    data = request.get_json() or {}
    pet_id = data.get('pet_id', 1)
    
    pet = PetProfile.query.get(pet_id)
    if not pet:
        pet = PetProfile.query.first()
        if not pet:
            return jsonify({'error': 'Pet profile not found'}), 404
        pet_id = pet.id

    body_part = data.get('body_part', 'SKIN')
    image_url = data.get('image_url', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=80')
    symptoms_note = data.get('symptoms_note', '')
    severity = data.get('severity', 'LOW')
    confidence_score = data.get('confidence_score', 0.92)
    ai_summary = data.get('ai_summary', f"{body_part} 부위 상태 분석: 경미한 이상 징후 관찰됨.")
    suggested_action = data.get('suggested_action', "미온수 세정 및 보습제 도포 권장")

    scan = AiVisionScan(
        pet_id=pet_id,
        body_part=body_part,
        image_url=image_url,
        symptoms_note=symptoms_note,
        severity=severity,
        confidence_score=confidence_score,
        ai_summary=ai_summary,
        suggested_action=suggested_action,
        vet_reviewed=False
    )
    db.session.add(scan)
    db.session.commit()
    return jsonify({'scan': scan.to_dict()}), 201`
  }
];

export const BackofficeAdminView: React.FC<BackofficeAdminViewProps> = ({
  scans,
  supplies,
  onReviewScan
}) => {
  const [adminTab, setAdminTab] = useState<'schema' | 'overview' | 'scans' | 'consultations' | 'supplies'>('schema');
  const [selectedScan, setSelectedScan] = useState<AIScanRecord | null>(scans[0] || null);
  const [vetNotes, setVetNotes] = useState('');
  const [reviewedScanIds, setReviewedScanIds] = useState<string[]>(['scan-1']);
  
  // Code export state
  const [selectedFilePath, setSelectedFilePath] = useState<string>('app.py');
  const [copyFeedback, setCopyFeedback] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [zipSuccess, setZipSuccess] = useState<boolean>(false);

  // Consultations state
  const [consultations, setConsultations] = useState([
    {
      id: 'c-101',
      petName: '버디 (골든 리트리버, 3세)',
      guardian: '김보호 (guardian@pawsitive.ai)',
      type: '1:1 온라인 상담',
      symptoms: '최근 복부 부위를 자주 긁고 가려워합니다. AI 스캔 결과는 경미한 습진으로 나왔는데 병원 진료가 시급할까요?',
      status: '답변 대기',
      vetReply: '',
      date: '2026-08-17 14:30'
    },
    {
      id: 'c-102',
      petName: '초코 (푸들, 5세)',
      guardian: '이지은 (jieun@example.com)',
      type: '동물의료센터 예약',
      symptoms: '정기 치아 스케일링 및 구강 검진 예약 희망',
      status: '예약 확정',
      vetReply: '8월 20일 오전 11:00 강남 24시 동물의료센터 내원 예약이 확정되었습니다.',
      date: '2026-08-16 09:15'
    }
  ]);

  const [activeConsultReply, setActiveConsultReply] = useState<{ [key: string]: string }>({});

  const currentFile = BACKEND_FILES.find(f => f.path === selectedFilePath) || BACKEND_FILES[0];

  const handleReviewSubmit = (scanId: string) => {
    if (!reviewedScanIds.includes(scanId)) {
      setReviewedScanIds([...reviewedScanIds, scanId]);
    }
    if (onReviewScan) {
      onReviewScan(scanId, vetNotes || '수의사 검토 완료: 특이사항 없음');
    }
    setVetNotes('');
  };

  const handleConsultReply = (id: string) => {
    const replyText = activeConsultReply[id];
    if (!replyText) return;
    setConsultations(consultations.map(c => 
      c.id === id ? { ...c, status: '답변 완료', vetReply: replyText } : c
    ));
    setActiveConsultReply({ ...activeConsultReply, [id]: '' });
  };

  const handleCopyCode = () => {
    if (currentFile) {
      navigator.clipboard.writeText(currentFile.content);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    }
  };

  const handleDownloadSingleFile = (filePath: string, content: string) => {
    const fileName = filePath.split('/').pop() || filePath;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ZIP Download for all Python & MySQL backend files
  const handleDownloadAllAsZip = async () => {
    try {
      setIsZipping(true);
      const zip = new JSZip();
      const backendFolder = zip.folder('backend');

      BACKEND_FILES.forEach(file => {
        if (backendFolder) {
          backendFolder.file(file.path, file.content);
        }
      });

      // Add a quick README into the zip
      backendFolder?.file('README.md', `# Pawsitive AI - Python Flask Backend & MySQL Setup Guide

## Quick Start
1. Install Dependencies:
   pip install -r requirements.txt

2. Run MySQL DDL:
   mysql -u root -p < schema.sql

3. Seed Test Data:
   python seed.py

4. Start Flask Server:
   python app.py
`);

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'pawsitive-backend-python.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setZipSuccess(true);
      setTimeout(() => setZipSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to generate ZIP:', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Top Backoffice Header */}
      <div className="bg-[#FFFFFF] p-6 border-2 border-[#1A1A1A] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">
              Pawsitive AI 백오피스 운영 서버 (Backoffice Admin)
            </h2>
            <span className="px-2 py-0.5 bg-[#E8E4D8] border border-[#1A1A1A]/30 text-[11px] font-mono font-bold text-[#1A1A1A] uppercase">
              ROLE: SUPER_ADMIN / VET
            </span>
          </div>
          <p className="text-xs text-[#8C8273]">
            Flask Python 백엔드 및 MySQL 테이블 구조 기반 관리자·수의사 전용 관제 시스템입니다.
          </p>
        </div>

        {/* System Stack Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F1EA] border border-[#1A1A1A]/20 text-xs font-mono">
            <Server className="w-3.5 h-3.5 text-[#1A1A1A]" />
            <span>Flask Python 3.10</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E8E4D8] border border-[#1A1A1A]/30 text-xs font-mono font-bold">
            <Database className="w-3.5 h-3.5 text-[#1A1A1A]" />
            <span>MySQL 8.0 (ORM)</span>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b-2 border-[#1A1A1A]/20">
        {[
          { id: 'schema', label: '📥 Python & MySQL 파일 익스포트 / 뷰어', icon: Download },
          { id: 'overview', label: '📊 통합 관제 대시보드', icon: Server },
          { id: 'scans', label: '🩺 AI 비전 스캔 판독 관리', icon: Stethoscope },
          { id: 'consultations', label: '💬 수의사 1:1 상담 & 예약', icon: Calendar },
          { id: 'supplies', label: '📦 소모품/재고 소진 현황', icon: Package },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = adminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all border ${
                isActive
                  ? 'bg-[#1A1A1A] text-[#F4F1EA] border-[#1A1A1A]'
                  : 'bg-[#FFFFFF] text-[#8C8273] hover:text-[#1A1A1A] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. EXPORT & SCHEMA TAB */}
      {adminTab === 'schema' && (
        <div className="space-y-6">
          {/* Prominent One-Click ZIP Download Action Box */}
          <div className="bg-[#1A1A1A] text-[#F4F1EA] p-6 border-2 border-[#1A1A1A] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FolderArchive className="w-6 h-6 text-[#D4A373]" />
                <h3 className="font-serif-kr font-bold text-lg text-[#F4F1EA]">
                  전체 Python 백엔드 폴더 일괄 다운로드 (ZIP)
                </h3>
              </div>
              <p className="text-xs text-[#C5BFAF] max-w-2xl leading-relaxed">
                모든 Python 소스코드(<code className="text-[#D4A373] font-mono">app.py</code>, <code className="text-[#D4A373] font-mono">models/</code>, <code className="text-[#D4A373] font-mono">routes/</code>) 및 MySQL <code className="text-[#D4A373] font-mono">schema.sql</code>, <code className="text-[#D4A373] font-mono">requirements.txt</code>가 포함된 완전한 압축파일을 1초 만에 바로 다운로드합니다.
              </p>
            </div>

            <button
              onClick={handleDownloadAllAsZip}
              disabled={isZipping}
              className="px-6 py-3.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shrink-0 shadow-sm"
            >
              {zipSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#1A1A1A]" />
                  <span>다운로드 완료!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-[#1A1A1A]" />
                  <span>{isZipping ? '압축 생성 중...' : '📦 백엔드 전체 ZIP 다운로드'}</span>
                </>
              )}
            </button>
          </div>

          {/* Export Methods Guide Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#FFFFFF] border-2 border-[#1A1A1A] space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-[#1A1A1A] text-[#F4F1EA] flex items-center justify-center font-bold text-[11px]">1</span>
                <span className="font-bold text-[#1A1A1A]">브라우저 원클릭 다운로드 (지금 바로 가능)</span>
              </div>
              <p className="text-[#8C8273] leading-relaxed">
                위의 <strong>[백엔드 전체 ZIP 다운로드]</strong> 버튼을 누르거나, 아래 목록에서 원하는 <code className="px-1 bg-[#F4F1EA] font-mono text-[#1A1A1A]">.py</code> 파일을 선택하여 개별 다운로드 버튼을 클릭하면 즉시 PC로 저장됩니다.
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] border border-[#1A1A1A]/30 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-[#D4A373] text-[#1A1A1A] flex items-center justify-center font-bold text-[11px]">2</span>
                <span className="font-bold text-[#1A1A1A]">AI Studio 프로젝트 전체 내보내기</span>
              </div>
              <p className="text-[#8C8273] leading-relaxed">
                화면 우측 상단의 <strong>설정/메뉴(Settings)</strong> $\rightarrow$ <strong>Export to ZIP</strong> 또는 <strong>Export to GitHub</strong>을 클릭하면 프론트엔드와 <code className="font-mono text-[#1A1A1A]">/backend</code> 폴더 전체가 동기화되어 내보내집니다.
              </p>
            </div>
          </div>

          {/* Interactive Code Viewer & Exporter */}
          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] grid grid-cols-1 lg:grid-cols-12">
            {/* File List Selector */}
            <div className="lg:col-span-4 border-r border-[#1A1A1A]/20 p-4 space-y-3 bg-[#F4F1EA]">
              <div className="flex items-center justify-between pb-2 border-b border-[#1A1A1A]/15">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#1A1A1A]">
                  <FolderTree className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  <span>BACKEND FILE TREE</span>
                </div>
                <span className="text-[10px] font-mono text-[#8C8273]">{BACKEND_FILES.length} Files</span>
              </div>

              {/* Grouped by Category */}
              {['Root / Config', 'Models (ORM)', 'Routes (API)', 'Database & Docs'].map((cat) => {
                const filesInCat = BACKEND_FILES.filter(f => f.category === cat);
                if (filesInCat.length === 0) return null;
                return (
                  <div key={cat} className="space-y-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#8C8273] px-1 block">
                      {cat}
                    </span>
                    {filesInCat.map((item) => {
                      const isSelected = selectedFilePath === item.path;
                      return (
                        <div
                          key={item.path}
                          onClick={() => setSelectedFilePath(item.path)}
                          className={`p-2 border cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#1A1A1A] text-[#F4F1EA] border-[#1A1A1A]'
                              : 'bg-[#FFFFFF] text-[#1A1A1A] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileCode className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#D4A373]' : 'text-[#8C8273]'}`} />
                            <span className="text-xs font-mono truncate">{item.path}</span>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadSingleFile(item.path, item.content);
                            }}
                            title={`${item.path} 다운로드`}
                            className={`p-1 transition-colors ${
                              isSelected ? 'hover:text-[#D4A373]' : 'hover:text-[#1A1A1A] text-[#8C8273]'
                            }`}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Code Viewer Panel */}
            <div className="lg:col-span-8 p-5 space-y-3 bg-[#FFFFFF] flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1A1A1A]/15">
                  <div className="flex items-center gap-2">
                    <Code className="w-4 h-4 text-[#1A1A1A]" />
                    <span className="text-xs font-mono font-bold text-[#1A1A1A]">
                      backend/{currentFile.path}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleCopyCode}
                      className="px-3 py-1.5 bg-[#F4F1EA] hover:bg-[#E8E4D8] text-[#1A1A1A] border border-[#1A1A1A]/30 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
                    >
                      {copyFeedback ? <Check className="w-3.5 h-3.5 text-[#2D6A4F]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copyFeedback ? '복사 완료!' : '코드 복사'}</span>
                    </button>

                    <button
                      onClick={() => handleDownloadSingleFile(currentFile.path, currentFile.content)}
                      className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333] text-[#F4F1EA] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D4A373]" />
                      <span>{currentFile.path.split('/').pop()} 다운로드</span>
                    </button>
                  </div>
                </div>

                {/* Preformatted Code Content */}
                <div className="mt-3 bg-[#1A1A1A] text-[#F4F1EA] p-4 rounded-none overflow-x-auto max-h-[500px] font-mono text-xs leading-relaxed border border-[#1A1A1A]">
                  <pre>{currentFile.content}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. OVERVIEW TAB */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C8273] block">TOTAL PETS (MySQL)</span>
              <p className="font-mono text-2xl font-bold text-[#1A1A1A]">1,248 <span className="text-xs font-normal text-[#8C8273]">마리</span></p>
              <span className="text-[10px] text-[#2D6A4F] font-semibold">↑ 이번 주 신규 +34</span>
            </div>

            <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C8273] block">AI SCANS RECORDED</span>
              <p className="font-mono text-2xl font-bold text-[#1A1A1A]">4,892 <span className="text-xs font-normal text-[#8C8273]">건</span></p>
              <span className="text-[10px] text-[#D4A373] font-semibold">Gemini 2.5 Flash 연동</span>
            </div>

            <div className="bg-[#FFFFFF] p-5 border-2 border-[#1A1A1A] space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#1A1A1A] font-bold block">PENDING VET REVIEWS</span>
              <p className="font-mono text-2xl font-bold text-[#D4A373]">
                {scans.filter(s => !reviewedScanIds.includes(s.id)).length} <span className="text-xs font-normal text-[#1A1A1A]">건 판독 대기</span>
              </p>
              <span className="text-[10px] text-[#8C8273]">수의사 전문 판독 필요</span>
            </div>

            <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8C8273] block">LOW STOCK ALERTS</span>
              <p className="font-mono text-2xl font-bold text-[#1A1A1A]">
                {supplies.filter(s => s.estimatedDepletionDays <= 5).length} <span className="text-xs font-normal text-[#8C8273]">개 품목</span>
              </p>
              <span className="text-[10px] text-[#C1121F] font-semibold">소진 D-5 이내 경보</span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-[#1A1A1A]" />
                <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">MySQL DB 테이블 아키텍처 상태</h3>
              </div>
              <span className="px-2.5 py-1 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-xs font-mono font-bold text-[#2D6A4F]">
                ● SQLAlchemy ORM Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
              <div className="p-4 bg-[#F4F1EA] border border-[#1A1A1A]/15 space-y-1.5">
                <span className="font-mono font-bold text-[#1A1A1A] block">1. users & pet_profiles</span>
                <p className="text-[#8C8273]">보호자 및 관리자/수의사 RBAC 권한, 견종/생년월일/체중 시계열 데이터</p>
                <span className="text-[10px] font-mono text-[#1A1A1A]">1:N 외래키 관계 (ON DELETE CASCADE)</span>
              </div>

              <div className="p-4 bg-[#F4F1EA] border border-[#1A1A1A]/15 space-y-1.5">
                <span className="font-mono font-bold text-[#1A1A1A] block">2. ai_vision_scans</span>
                <p className="text-[#8C8273]">AI 비전 판독 이미지 URL, 증상 메모, 위험도(LOW/MED/HIGH), 수의사 승인 플래그</p>
                <span className="text-[10px] font-mono text-[#1A1A1A]">복합 인덱스 (pet_id, severity, vet_reviewed)</span>
              </div>

              <div className="p-4 bg-[#F4F1EA] border border-[#1A1A1A]/15 space-y-1.5">
                <span className="font-mono font-bold text-[#1A1A1A] block">3. supplies & consultations</span>
                <p className="text-[#8C8273]">일일 소비량 수식(D=Q/C), 수의사 1:1 상담 및 동물의료센터 예약 상태머신</p>
                <span className="text-[10px] font-mono text-[#1A1A1A]">상태 ENUM (PENDING, ASSIGNED, COMPLETED)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. AI SCANS REVIEW TAB */}
      {adminTab === 'scans' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between pb-2">
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">진단 스캔 대기열 (Queue)</h3>
              <span className="text-xs font-mono text-[#8C8273]">{scans.length}건 등록됨</span>
            </div>

            <div className="space-y-2">
              {scans.map((scan) => {
                const isReviewed = reviewedScanIds.includes(scan.id);
                const isSelected = selectedScan?.id === scan.id;
                return (
                  <div
                    key={scan.id}
                    onClick={() => setSelectedScan(scan)}
                    className={`p-4 border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#E8E4D8] border-[#1A1A1A]'
                        : 'bg-[#FFFFFF] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-[#1A1A1A] text-[#F4F1EA] font-mono text-[10px] uppercase font-bold">
                          {scan.bodyPartLabel}
                        </span>
                        <h4 className="font-serif-kr font-bold text-xs text-[#1A1A1A]">{scan.title}</h4>
                      </div>
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold ${
                        scan.severity === 'HIGH' ? 'bg-[#C1121F] text-white' :
                        scan.severity === 'MEDIUM' ? 'bg-[#D4A373] text-[#1A1A1A]' : 'bg-[#E8E4D8] text-[#1A1A1A]'
                      }`}>
                        {scan.severity}
                      </span>
                    </div>

                    <p className="text-xs text-[#8C8273] line-clamp-1 mb-2">{scan.summary}</p>

                    <div className="flex items-center justify-between text-[11px] font-mono text-[#8C8273]">
                      <span>{scan.date}</span>
                      <span className={isReviewed ? 'text-[#2D6A4F] font-bold' : 'text-[#D4A373] font-bold'}>
                        {isReviewed ? '✓ 수의사 검토 완료' : '⏳ 판독 대기'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] p-6 border-2 border-[#1A1A1A] space-y-5">
            {selectedScan ? (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/15">
                  <div>
                    <span className="text-[11px] font-mono text-[#8C8273] uppercase block">AI SCAN RECORD DETAIL</span>
                    <h3 className="font-serif-kr text-base font-bold text-[#1A1A1A]">{selectedScan.title}</h3>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 bg-[#F4F1EA] border border-[#1A1A1A]/20">
                    신뢰도: {selectedScan.confidence}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedScan.imageUrl && (
                    <div className="sm:col-span-1 border border-[#1A1A1A]/20">
                      <img 
                        src={selectedScan.imageUrl} 
                        alt="Scan target" 
                        className="w-full h-40 object-cover" 
                      />
                    </div>
                  )}
                  <div className={selectedScan.imageUrl ? "sm:col-span-2 space-y-2 text-xs" : "sm:col-span-3 space-y-2 text-xs"}>
                    <div className="p-3 bg-[#F4F1EA] border border-[#1A1A1A]/15">
                      <span className="font-mono font-bold text-[#1A1A1A] block mb-1">AI 모델 분석 요약</span>
                      <p className="text-[#8C8273] leading-relaxed">{selectedScan.summary}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-bold text-[#1A1A1A] block">주요 관찰 소견:</span>
                      <ul className="list-disc pl-4 text-[#8C8273] space-y-0.5">
                        {selectedScan.observations.map((obs, i) => (
                          <li key={i}>{obs}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-[#E8E4D8] border border-[#1A1A1A]/20 space-y-3">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-[#1A1A1A]" />
                    <h4 className="font-serif-kr font-bold text-xs text-[#1A1A1A]">수의사 전문 판독 소견 등록</h4>
                  </div>

                  <textarea
                    rows={3}
                    value={vetNotes}
                    onChange={(e) => setVetNotes(e.target.value)}
                    placeholder="환부 사진 및 AI 진단 결과를 검토한 전문 수의사 소견을 입력하세요."
                    className="w-full p-2.5 border border-[#1A1A1A]/30 bg-[#FFFFFF] text-xs font-sans"
                  ></textarea>

                  <div className="flex justify-end">
                    <button
                      onClick={() => handleReviewSubmit(selectedScan.id)}
                      className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#333] text-[#F4F1EA] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                    >
                      <Check className="w-4 h-4 text-[#D4A373]" />
                      <span>판독 완료 및 보호자 전달</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-12 text-center text-[#8C8273] text-xs font-mono">
                좌측 목록에서 스캔 기록을 선택해주세요.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. CONSULTATIONS TAB */}
      {adminTab === 'consultations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">보호자 1:1 상담 및 동물의료센터 예약 관제</h3>
            <span className="text-xs font-mono text-[#8C8273]">{consultations.length}건의 요청</span>
          </div>

          <div className="space-y-4">
            {consultations.map((c) => (
              <div key={c.id} className="bg-[#FFFFFF] p-6 border-2 border-[#1A1A1A] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1A1A1A]/15">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 bg-[#1A1A1A] text-[#F4F1EA] font-mono text-xs font-bold">
                      {c.type}
                    </span>
                    <h4 className="font-serif-kr font-bold text-sm text-[#1A1A1A]">{c.petName}</h4>
                    <span className="text-xs text-[#8C8273]">({c.guardian})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#8C8273]">{c.date}</span>
                    <span className={`px-2.5 py-1 text-xs font-bold font-mono ${
                      c.status === '답변 대기' ? 'bg-[#D4A373] text-[#1A1A1A]' : 'bg-[#E8E4D8] text-[#2D6A4F]'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                </div>

                <div className="text-xs font-sans space-y-1">
                  <span className="font-bold text-[#1A1A1A] block">보호자 접수 증상:</span>
                  <p className="p-3 bg-[#F4F1EA] border border-[#1A1A1A]/15 text-[#1A1A1A] leading-relaxed">
                    {c.symptoms}
                  </p>
                </div>

                {c.vetReply ? (
                  <div className="p-3 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-xs space-y-1">
                    <span className="font-mono font-bold text-[#1A1A1A] block">등록된 수의사 답변/예약안내:</span>
                    <p className="text-[#1A1A1A]">{c.vetReply}</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                      수의사 상담 답변 작성
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={activeConsultReply[c.id] || ''}
                        onChange={(e) => setActiveConsultReply({ ...activeConsultReply, [c.id]: e.target.value })}
                        placeholder="보호자에게 전송할 상담 답변 또는 병원 내원 안내를 입력하세요."
                        className="flex-1 p-2.5 border border-[#1A1A1A]/30 bg-[#FFFFFF] text-xs"
                      />
                      <button
                        onClick={() => handleConsultReply(c.id)}
                        className="px-4 py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] flex items-center gap-1.5 shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>답변 전송</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. SUPPLIES TAB */}
      {adminTab === 'supplies' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">소모품 실시간 재고 & D-Day 소진 현황</h3>
            <span className="text-xs font-mono text-[#8C8273]">AI 소진 공식 (D = Q / C) 적용</span>
          </div>

          <div className="bg-[#FFFFFF] border-2 border-[#1A1A1A] overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#1A1A1A] text-[#F4F1EA] font-mono text-[11px] uppercase">
                <tr>
                  <th className="p-3">품목명 (Item)</th>
                  <th className="p-3">분류</th>
                  <th className="p-3">현재 잔여량</th>
                  <th className="p-3">일일 소비율</th>
                  <th className="p-3">예상 소진일 (D-Day)</th>
                  <th className="p-3">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]/10">
                {supplies.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F4F1EA] transition-colors">
                    <td className="p-3 font-bold text-[#1A1A1A]">{s.name}</td>
                    <td className="p-3 font-mono uppercase text-[#8C8273]">{s.category}</td>
                    <td className="p-3 font-mono font-bold text-[#1A1A1A]">{s.currentQuantity} {s.unit} / {s.totalQuantity} {s.unit}</td>
                    <td className="p-3 font-mono text-[#8C8273]">{s.dailyConsumption} {s.unit}/일</td>
                    <td className="p-3 font-mono font-bold text-[#1A1A1A]">
                      D-{s.estimatedDepletionDays} ({s.depletionDate})
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 text-[10px] font-mono font-bold ${
                        s.estimatedDepletionDays <= 5
                          ? 'bg-[#C1121F] text-white'
                          : 'bg-[#E8E4D8] text-[#1A1A1A]'
                      }`}>
                        {s.estimatedDepletionDays <= 5 ? '🔴 긴급 재주문 권장' : '🟢 재고 여유'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
