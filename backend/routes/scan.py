import os
from flask import Blueprint, request, jsonify
from ..models import db, AiVisionScan, PetProfile

scan_bp = Blueprint('scan', __name__, url_prefix='/api/scans')

@scan_bp.route('', methods=['GET'])
def list_scans():
    pet_id = request.args.get('pet_id', type=int)
    query = AiVisionScan.query
    if pet_id:
        query = query.filter_by(pet_id=pet_id)
    scans = query.order_by(AiVisionScan.created_at.desc()).all()
    return jsonify({'scans': [s.to_dict() for s in scans]})

@scan_bp.route('', methods=['POST'])
def create_scan():
    data = request.get_json() or {}
    pet_id = data.get('pet_id', 1)
    
    pet = PetProfile.query.get(pet_id)
    if not pet:
        pet = PetProfile.query.first()
        if not pet:
            return jsonify({'error': 'Pet profile not found'}), 404
        pet_id = pet.id

    body_part = data.get('body_part', 'SKIN')
    image_url = data.get('image_url', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=80')
    symptoms_note = data.get('symptoms_note', '')
    
    # AI Analysis integration or mock values
    severity = data.get('severity', 'LOW')
    confidence_score = data.get('confidence_score', 0.92)
    ai_summary = data.get('ai_summary', f"{body_part} 부위 상태 분석: 경미한 이상 징후 또는 건조 소견 관찰됨.")
    suggested_action = data.get('suggested_action', "미온수 세정 및 보습제 도포 후 3일간 추적 관찰 권장")

    scan = AiVisionScan(
        pet_id=pet_id,
        body_part=body_part,
        image_url=image_url,
        symptoms_note=symptoms_note,
        severity=severity,
        confidence_score=confidence_score,
        ai_summary=ai_summary,
        suggested_action=suggested_action,
        vet_reviewed=False
    )
    db.session.add(scan)
    db.session.commit()
    return jsonify({'scan': scan.to_dict()}), 201
