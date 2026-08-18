from flask import Blueprint, request, jsonify
from ..models import db, Supply

supply_bp = Blueprint('supply', __name__, url_prefix='/api/supplies')

@supply_bp.route('', methods=['GET'])
def list_supplies():
    pet_id = request.args.get('pet_id', type=int)
    query = Supply.query
    if pet_id:
        query = query.filter_by(pet_id=pet_id)
    supplies = query.all()
    for s in supplies:
        s.calculate_depletion()
    db.session.commit()
    return jsonify({'supplies': [s.to_dict() for s in supplies]})

@supply_bp.route('/<int:supply_id>/consume', methods=['POST'])
def consume_supply(supply_id):
    supply = Supply.query.get_or_404(supply_id)
    data = request.get_json() or {}
    amount = float(data.get('amount', supply.daily_consumption))

    current = float(supply.current_quantity) - amount
    supply.current_quantity = max(0.0, current)
    supply.calculate_depletion()
    db.session.commit()
    return jsonify({'supply': supply.to_dict()})

@supply_bp.route('/<int:supply_id>/restock', methods=['POST'])
def restock_supply(supply_id):
    supply = Supply.query.get_or_404(supply_id)
    data = request.get_json() or {}
    added = float(data.get('amount', supply.total_quantity))
    
    supply.current_quantity = float(supply.current_quantity) + added
    supply.calculate_depletion()
    db.session.commit()
    return jsonify({'supply': supply.to_dict()})
