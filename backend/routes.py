from datetime import datetime

from flask import Blueprint, jsonify, request

from . import db
from .models import Reservation, Spot

api_bp = Blueprint("api_bp", __name__)


def _parse_bool(value, default=False):
    if value is None:
        return default
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.lower() in {"1", "true", "yes", "reserved"}
    return bool(value)


def _parse_datetime(value):
    if not value:
        return None
    if isinstance(value, str):
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    return value


@api_bp.route("/spots", methods=["GET"])
def get_spots():
    spots = Spot.query.order_by(Spot.id).all()
    return jsonify([spot.to_dict() for spot in spots])


@api_bp.route("/spots", methods=["POST"])
def create_spot():
    data = request.get_json(silent=True) or {}
    number = data.get("number")

    if not number:
        return jsonify({"error": "Spot number is required."}), 400

    spot = Spot(
        number=str(number),
        rate=float(data.get("rate", 0)),
        reserved=_parse_bool(data.get("reserved"), False),
    )
    db.session.add(spot)
    db.session.commit()

    return jsonify(spot.to_dict()), 201


@api_bp.route("/spots/<int:spot_id>", methods=["PUT"])
def update_spot(spot_id):
    spot = Spot.query.get_or_404(spot_id)
    data = request.get_json(silent=True) or {}

    if "number" in data:
        spot.number = str(data["number"])
    if "rate" in data:
        spot.rate = float(data["rate"])
    if "reserved" in data:
        spot.reserved = _parse_bool(data["reserved"], spot.reserved)

    if spot.reserved and ("start_time" in data or "end_time" in data):
        reservation = Reservation(
            spot=spot,
            start_time=_parse_datetime(data.get("start_time")) or datetime.utcnow(),
            end_time=_parse_datetime(data.get("end_time")),
        )
        db.session.add(reservation)

    db.session.commit()
    return jsonify(spot.to_dict())


@api_bp.route("/spots/<int:spot_id>", methods=["DELETE"])
def delete_spot(spot_id):
    spot = Spot.query.get_or_404(spot_id)
    db.session.delete(spot)
    db.session.commit()

    return jsonify({"deleted": True, "id": spot_id})
