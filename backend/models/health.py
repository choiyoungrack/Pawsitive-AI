from datetime import datetime
from . import db

class HealthLog(db.Model):
    __tablename__ = 'health_logs'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    pet_id = db.Column(db.BigInteger, db.ForeignKey('pet_profiles.id', ondelete='CASCADE'), nullable=False, index=True)
    category = db.Column(db.Enum('FOOD', 'WALK', 'MEDICATION', 'BOWEL', 'WEIGHT', 'GENERAL'), nullable=False)
    title = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=True)
    metric_value = db.Column(db.String(60), nullable=True)
    status_tag = db.Column(db.String(50), nullable=True)
    recorded_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'category': self.category,
            'title': self.title,
            'description': self.description,
            'metric_value': self.metric_value,
            'status_tag': self.status_tag,
            'recorded_at': self.recorded_at.isoformat() if self.recorded_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
