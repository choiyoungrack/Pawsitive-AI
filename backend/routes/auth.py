from flask import Blueprint, request, jsonify
from ..models import db, User

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')

    if not email:
        return jsonify({'error': 'Email is required'}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        # Auto provision user for initial dev/mock if needed
        user = User(
            email=email,
            password_hash='hashed_sample_password',
            name=data.get('name', email.split('@')[0]),
            role=data.get('role', 'USER')
        )
        db.session.add(user)
        db.session.commit()

    return jsonify({
        'message': 'Login successful',
        'user': user.to_dict(),
        'token': f"mock-jwt-token-for-{user.id}"
    })

@auth_bp.route('/me', methods=['GET'])
def get_current_user():
    # Retrieve user from query or auth header
    user_id = request.args.get('user_id', 1, type=int)
    user = User.query.get(user_id)
    if not user:
        user = User.query.first()
        if not user:
            return jsonify({'error': 'No users found'}), 404
    return jsonify({'user': user.to_dict()})
