from __future__ import annotations

import os

from flask import Flask, jsonify
from flask_cors import CORS

from models import db
from routes import assets_bp


BASE_DIR = os.path.abspath(os.path.dirname(__file__))
DATABASE_PATH = os.path.join(BASE_DIR, 'assets.db')


def create_app() -> Flask:
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{DATABASE_PATH}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    CORS(app)
    db.init_app(app)

    app.register_blueprint(assets_bp)

    @app.get('/')
    def health_check():
        return jsonify({'message': 'Public Assets Tracking API is running'})

    with app.app_context():
        db.create_all()

    return app


app = create_app()


if __name__ == '__main__':
    port = int(os.environ.get('PORT', '5001'))
    app.run(host='0.0.0.0', port=port, debug=True)
