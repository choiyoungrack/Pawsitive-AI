from datetime import datetime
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
    
    # Backoffice / Vet Review
    vet_reviewed = db.Column(db.Boolean, nullable=False, default=False, index=True)
    vet_reviewed_by = db.Column(db.BigInteger, db.ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    vet_review_notes = db.Column(db.Text, nullable=True)
    vet_reviewed_at = db.Column(db.DateTime, nullable=True)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    reviewer = db.relationship('User', foreign_keys=[vet_reviewed_by])

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'pet_name': self.pet.name if self.pet else None,
            'body_part': self.body_part,
            'image_url': self.image_url,
            'symptoms_note': self.symptoms_note,
            'severity': self.severity,
            'confidence_score': float(self.confidence_score) if self.confidence_score is not None else 0.0,
            'ai_summary': self.ai_summary,
            'suggested_action': self.suggested_action,
            'vet_reviewed': self.vet_reviewed,
            'vet_reviewed_by': self.vet_reviewed_by,
            'vet_review_notes': self.vet_review_notes,
            'vet_reviewed_at': self.vet_reviewed_at.isoformat() if self.vet_reviewed_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
