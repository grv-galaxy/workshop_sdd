import os


class Config:
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, os.pardir))
    INSTANCE_DIR = os.path.join(PROJECT_ROOT, "instance")
    SQLALCHEMY_DATABASE_URI = f"sqlite:///{os.path.join(INSTANCE_DIR, 'parking.db')}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    @staticmethod
    def ensure_instance_dir():
        os.makedirs(Config.INSTANCE_DIR, exist_ok=True)
