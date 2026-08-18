import os
from flask import Flask, jsonify
from flask_cors import CORS
from .config import config_by_name
from .models import db

def create_app(config_name=None):
    if not config_name:
        config_name = os.environ.get('FLASK_ENV', 'default')

    app = Flask(__name__)
    app.config.from_object(config_by_name[config_name])

    # Enable CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Initialize extensions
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

    # Auto create tables if needed (safe fallback)
    with app.app_context():
        try:
            db.create_all()
        except Exception as e:
            print(f"Database connection notice: {e}")

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=True)
