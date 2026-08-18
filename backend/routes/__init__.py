from .auth import auth_bp
from .pet import pet_bp
from .scan import scan_bp
from .health import health_bp
from .supply import supply_bp
from .admin import admin_bp

__all__ = [
    'auth_bp',
    'pet_bp',
    'scan_bp',
    'health_bp',
    'supply_bp',
    'admin_bp'
]
