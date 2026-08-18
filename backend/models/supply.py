from datetime import datetime, timedelta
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
        """AI Depletion Formula: D = Q / C"""
        curr = float(self.current_quantity) if self.current_quantity else 0
        rate = float(self.daily_consumption) if self.daily_consumption else 1
        if rate <= 0:
            rate = 1
        days = int(curr / rate)
        self.estimated_depletion_days = max(0, days)
        self.depletion_date = (datetime.utcnow() + timedelta(days=days)).date()
        return self.estimated_depletion_days

    def to_dict(self):
        return {
            'id': self.id,
            'pet_id': self.pet_id,
            'pet_name': self.pet.name if self.pet else None,
            'category': self.category,
            'name': self.name,
            'total_quantity': float(self.total_quantity) if self.total_quantity is not None else 0.0,
            'current_quantity': float(self.current_quantity) if self.current_quantity is not None else 0.0,
            'daily_consumption': float(self.daily_consumption) if self.daily_consumption is not None else 0.0,
            'unit': self.unit,
            'price_krw': self.price_krw,
            'purchase_url': self.purchase_url,
            'image_url': self.image_url,
            'estimated_depletion_days': self.estimated_depletion_days,
            'depletion_date': self.depletion_date.isoformat() if self.depletion_date else None,
            'is_low_stock': self.estimated_depletion_days <= 5
        }
