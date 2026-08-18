from datetime import datetime
from flask import Blueprint, request, jsonify
from ..models import (
    db, User, PetProfile, AiVisionScan, HealthLog, Supply, VetConsultation, AdminAuditLog
)

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

def log_admin_action(admin_id, action, resource, target_id=None, details=None):
    try:
        log = AdminAuditLog(
            admin_user_id=admin_id,
            action=action,
            target_resource=resource,
            target_id=target_id,
            details=details,
            ip_address=request.remote_addr
        )
        db.session.add(log)
        db.session.commit()
    except Exception as e:
        print(f"Failed to log admin action: {e}")

@admin_bp.route('/overview', methods=['GET'])
def backoffice_overview():
    """Returns real-time KPI metrics for the Backoffice Operations center"""
    total_pets = PetProfile.query.count()
    total_users = User.query.count()
    total_scans = AiVisionScan.query.count()
    pending_vet_reviews = AiVisionScan.query.filter_by(vet_reviewed=False).count()
    high_severity_scans = AiVisionScan.query.filter_by(severity='HIGH').count()
    pending_consultations = VetConsultation.query.filter_by(status='PENDING').count()
    
    # Low supplies count
    low_supplies = Supply.query.filter(Supply.estimated_depletion_days <= 5).count()

    return jsonify({
        'overview': {
            'total_pets': total_pets,
            'total_users': total_users,
            'total_scans': total_scans,
            'pending_vet_reviews': pending_vet_reviews,
            'high_severity_scans': high_severity_scans,
            'pending_consultations': pending_consultations,
            'low_supplies': low_supplies,
            'server_time': datetime.utcnow().isoformat()
        }
    })

@admin_bp.route('/scans', methods=['GET'])
def admin_list_scans():
    severity = request.args.get('severity')
    vet_reviewed = request.args.get('vet_reviewed')
    
    query = AiVisionScan.query
    if severity:
        query = query.filter_by(severity=severity)
    if vet_reviewed is not None:
        is_rev = vet_reviewed.lower() in ['true', '1']
        query = query.filter_by(vet_reviewed=is_rev)

    scans = query.order_by(AiVisionScan.created_at.desc()).all()
    return jsonify({'scans': [s.to_dict() for s in scans]})

@admin_bp.route('/scans/<int:scan_id>/review', methods=['PUT', 'POST'])
def admin_review_scan(scan_id):
    scan = AiVisionScan.query.get_or_404(scan_id)
    data = request.get_json() or {}
    
    admin_id = data.get('admin_user_id', 1)
    notes = data.get('vet_review_notes', '수의사 검토 완료: 특이 소견 없음.')

    scan.vet_reviewed = True
    scan.vet_reviewed_by = admin_id
    scan.vet_review_notes = notes
    scan.vet_reviewed_at = datetime.utcnow()
    
    db.session.commit()
    log_admin_action(admin_id, 'REVIEW_AI_SCAN', 'ai_vision_scans', scan.id, {'notes': notes})

    return jsonify({'message': 'Scan review registered successfully', 'scan': scan.to_dict()})

@admin_bp.route('/consultations', methods=['GET'])
def admin_list_consultations():
    status = request.args.get('status')
    query = VetConsultation.query
    if status:
        query = query.filter_by(status=status)
    consults = query.order_by(VetConsultation.created_at.desc()).all()
    return jsonify({'consultations': [c.to_dict() for c in consults]})

@admin_bp.route('/consultations/<int:consult_id>', methods=['PUT', 'PATCH'])
def admin_update_consultation(consult_id):
    consult = VetConsultation.query.get_or_404(consult_id)
    data = request.get_json() or {}
    
    admin_id = data.get('admin_user_id', 1)
    if 'status' in data:
        consult.status = data['status']
    if 'vet_response' in data:
        consult.vet_response = data['vet_response']
    if 'assigned_vet_id' in data:
        consult.assigned_vet_id = data['assigned_vet_id']
    if 'booked_datetime' in data:
        consult.booked_datetime = data['booked_datetime']

    db.session.commit()
    log_admin_action(admin_id, 'UPDATE_CONSULTATION', 'vet_consultations', consult.id, {'status': consult.status})

    return jsonify({'consultation': consult.to_dict()})

@admin_bp.route('/pets', methods=['GET'])
def admin_list_pets():
    pets = PetProfile.query.order_by(PetProfile.created_at.desc()).all()
    return jsonify({'pets': [p.to_dict() for p in pets]})

@admin_bp.route('/audit-logs', methods=['GET'])
def admin_audit_logs():
    logs = AdminAuditLog.query.order_by(AdminAuditLog.created_at.desc()).limit(100).all()
    return jsonify({'audit_logs': [l.to_dict() for l in logs]})
