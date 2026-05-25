from . import db

class Spot(db.Model):
    __tablename__ = 'spots'
    id = db.Column(db.Integer, primary_key=True)
    label = db.Column(db.String(10), nullable=False, unique=True)
    status = db.Column(db.String(20), nullable=False, default='available')  # available, reserved, occupied
    hourly_rate = db.Column(db.Float, nullable=False, default=5.0)
    # reservation stored as JSON: {vehicle, duration, timestamp}
    reservation = db.Column(db.JSON, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'label': self.label,
            'status': self.status,
            'hourly_rate': self.hourly_rate,
            'reservation': self.reservation,
        }
