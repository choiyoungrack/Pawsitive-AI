from datetime import datetime
from flask import Blueprint, request, jsonify
from ..models import db, HealthLog, PetProfile

health_bp = Blueprint('health', __name__, url_prefix='/api/health-logs')

@health_bp.route('', methods=['GET'])
def list_health_logs():
    pet_id = request.args.get('pet_id', type=int)
    category = request.args.get('category')
    
    query = HealthLog.query
    if pet_id:
        query = query.filter_by(pet_id=pet_id)
    if category:
        query = query.filter_by(category=category)
        
    logs = query.order_by(HealthLog.recorded_at.desc()).all()
    return jsonify({'health_logs': [l.to_dict() for l in logs]})

@health_bp.route('', methods=['POST'])
def add_health_log():
    data = request.get_json() or {}
    pet_id = data.get('pet_id', 1)

    log = HealthLog(
        pet_id=pet_id,
        category=data.get('category', 'GENERAL'),
        title=data.get('title', '일일 케어 기록'),
        description=data.get('description', ''),
        metric_value=data.get('metric_value', ''),
        status_tag=data.get('status_tag', '양호'),
        recorded_at=datetime.utcnow()
    )
    db.session.add(log)
    db.session.commit()
    return jsonify({'health_log': log.to_dict()}), 201
