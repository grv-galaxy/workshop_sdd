from flask import Blueprint, request, jsonify
from .models import Spot
from . import db

api_bp = Blueprint('api', __name__)

@api_bp.route('/spots', methods=['GET'])
def get_spots():
    spots = Spot.query.all()
    return jsonify([spot.to_dict() for spot in spots])

@api_bp.route('/spots', methods=['POST'])
def create_spot():
    data = request.get_json()
    spot = Spot(label=data.get('label'), status=data.get('status', 'available'))
    db.session.add(spot)
    db.session.commit()
    return jsonify(spot.to_dict()), 201

@api_bp.route('/spots/<int:spot_id>', methods=['PUT'])
def update_spot(spot_id):
    spot = Spot.query.get_or_404(spot_id)
    data = request.get_json()
    spot.label = data.get('label', spot.label)
    spot.status = data.get('status', spot.status)
    spot.reservation = data.get('reservation', spot.reservation)
    db.session.commit()
    return jsonify(spot.to_dict())

@api_bp.route('/spots/<int:spot_id>', methods=['DELETE'])
def delete_spot(spot_id):
    spot = Spot.query.get_or_404(spot_id)
    db.session.delete(spot)
    db.session.commit()
    return '', 204
