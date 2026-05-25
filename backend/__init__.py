from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

from .config import Config

db = SQLAlchemy()


def create_app():
    app = Flask(__name__, instance_path=Config.INSTANCE_DIR)
    app.config.from_object(Config)

    Config.ensure_instance_dir()
    CORS(app)
    db.init_app(app)

    from .routes import api_bp

    app.register_blueprint(api_bp, url_prefix="/api")

    with app.app_context():
        from . import models  # noqa: F401

        db.create_all()

    return app
