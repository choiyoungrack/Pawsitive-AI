from datetime import datetime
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
        }
