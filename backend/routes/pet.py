from flask import Blueprint, request, jsonify
from ..models import db, PetProfile, User

pet_bp = Blueprint('pet', __name__, url_prefix='/api/pets')

@pet_bp.route('', methods=['GET'])
def list_pets():
    user_id = request.args.get('user_id', type=int)
    query = PetProfile.query
    if user_id:
        query = query.filter_by(user_id=user_id)
    pets = query.all()
    return jsonify({'pets': [p.to_dict() for p in pets]})

@pet_bp.route('/<int:pet_id>', methods=['GET'])
def get_pet(pet_id):
    pet = PetProfile.query.get_or_404(pet_id)
    return jsonify({'pet': pet.to_dict()})

@pet_bp.route('', methods=['POST'])
def create_pet():
    data = request.get_json() or {}
    user_id = data.get('user_id', 1)
    
    # Ensure user exists
    user = User.query.get(user_id)
    if not user:
        user = User(email=f"user_{user_id}@pawsitive.ai", password_hash='hash', name='반려인', role='USER')
        db.session.add(user)
        db.session.flush()

    pet = PetProfile(
        user_id=user.id,
        name=data.get('name', '반려견'),
        breed=data.get('breed', '믹스견'),
        age_years=data.get('age_years', 2),
        gender=data.get('gender', 'NEUTERED_MALE'),
        weight_kg=data.get('weight_kg', 10.0),
        target_weight_kg=data.get('target_weight_kg'),
        avatar_url=data.get('avatar_url')
    )
    db.session.add(pet)
    db.session.commit()
    return jsonify({'pet': pet.to_dict()}), 201

@pet_bp.route('/<int:pet_id>', methods=['PUT', 'PATCH'])
def update_pet(pet_id):
    pet = PetProfile.query.get_or_404(pet_id)
    data = request.get_json() or {}

    for field in ['name', 'breed', 'age_years', 'gender', 'weight_kg', 'target_weight_kg', 'avatar_url', 'medical_notes']:
        if field in data:
            setattr(pet, field, data[field])

    db.session.commit()
    return jsonify({'pet': pet.to_dict()})
