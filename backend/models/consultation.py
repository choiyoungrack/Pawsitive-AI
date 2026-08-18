from datetime import datetime
from . import db

class VetConsultation(db.Model):
    __tablename__ = 'vet_consultations'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    pet_id = db.Column(db.BigInteger, db.ForeignKey('pet_profiles.id', ondelete='CASCADE'), nullable=False, index=True)
    scan_id = db.Column(db.BigInteger, db.ForeignKey('ai_vision_scans.id', ondelete='SET NULL'), nullable=True)
    assigned_vet_id = db.Column(db.BigInteger, db.ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    type = db.Column(db.Enum('ONLINE_CONSULT', 'HOSPITAL_BOOKING'), nullable=False, default='ONLINE_CONSULT', index=True)
    status = db.Column(db.Enum('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'), nullable=False, default='PENDING', index=True)
    symptoms_detail = db.Column(db.Text, nullable=False)
    vet_response = db.Column(db.Text, nullable=True)
    hospital_name = db.Column(db.String(120), nullable=True)
    hospital_address = db.Column(db.String(200), nullable=True)
    booked_datetime = db.Column(db.DateTime, nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    assigned_vet = db.relationship('User', foreign_keys=[assigned_vet_id])
    scan = db.relationship('AiVisionScan', foreign_keys=[scan_id])

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'pet_name': self.pet.name if self.pet else None,
            'scan_id': self.scan_id,
            'assigned_vet_id': self.assigned_vet_id,
            'assigned_vet_name': self.assigned_vet.name if self.assigned_vet else None,
            'type': self.type,
            'status': self.status,
            'symptoms_detail': self.symptoms_detail,
            'vet_response': self.vet_response,
            'hospital_name': self.hospital_name,
            'hospital_address': self.hospital_address,
            'booked_datetime': self.booked_datetime.isoformat() if self.booked_datetime else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
