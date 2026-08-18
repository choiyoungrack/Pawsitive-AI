from datetime import datetime
from . import db

class AdminAuditLog(db.Model):
    __tablename__ = 'admin_audit_logs'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    admin_user_id = db.Column(db.BigInteger, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    action = db.Column(db.String(100), nullable=False)
    target_resource = db.Column(db.String(60), nullable=False)
    target_id = db.Column(db.BigInteger, nullable=True)
    details = db.Column(db.JSON, nullable=True)
    ip_address = db.Column(db.String(45), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)

    def to_dict(self):
        return {
            'id': self.id,
            'admin_user_id': self.admin_user_id,
            'admin_name': self.admin_user.name if self.admin_user else None,
            'admin_email': self.admin_user.email if self.admin_user else None,
            'action': self.action,
            'target_resource': self.target_resource,
            'target_id': self.target_id,
            'details': self.details,
            'ip_address': self.ip_address,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
