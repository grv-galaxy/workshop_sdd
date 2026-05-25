from datetime import datetime

from . import db


class Spot(db.Model):
    __tablename__ = "spots"

    id = db.Column(db.Integer, primary_key=True)
    number = db.Column(db.String(32), nullable=False, unique=True)
    rate = db.Column(db.Float, nullable=False, default=0.0)
    reserved = db.Column(db.Boolean, nullable=False, default=False)

    reservations = db.relationship(
        "Reservation",
        back_populates="spot",
        cascade="all, delete-orphan",
        lazy=True,
    )

    def to_dict(self):
        return {
            "id": self.id,
            "number": self.number,
            "rate": self.rate,
            "reserved": self.reserved,
        }


class Reservation(db.Model):
    __tablename__ = "reservations"

    id = db.Column(db.Integer, primary_key=True)
    spot_id = db.Column(db.Integer, db.ForeignKey("spots.id"), nullable=False)
    start_time = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    end_time = db.Column(db.DateTime, nullable=True)

    spot = db.relationship("Spot", back_populates="reservations")
