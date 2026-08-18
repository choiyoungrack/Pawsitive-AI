from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from .user import User
from .pet import PetProfile
from .scan import AiVisionScan
from .health import HealthLog
from .supply import Supply
from .consultation import VetConsultation
from .audit import AdminAuditLog

__all__ = [
    'db',
    'User',
    'PetProfile',
    'AiVisionScan',
    'HealthLog',
    'Supply',
    'VetConsultation',
    'AdminAuditLog',
]
