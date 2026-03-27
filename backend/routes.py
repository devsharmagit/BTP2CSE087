from __future__ import annotations

import os
from io import BytesIO

import qrcode
from flask import Blueprint, jsonify, request, send_file

from models import Asset, db


assets_bp = Blueprint('assets', __name__)

ALLOWED_STATUSES = {'working', 'damaged', 'under_repair'}


def _validate_status(status: str | None) -> bool:
    return status in ALLOWED_STATUSES


def _asset_or_404(asset_id: int):
    asset = db.session.get(Asset, asset_id)
    if asset is None:
        return None, (jsonify({'error': 'Asset not found'}), 404)
    return asset, None


@assets_bp.get('/assets')
def list_assets():
    assets = Asset.query.order_by(Asset.updated_at.desc()).all()
    return jsonify([asset.to_dict() for asset in assets])


@assets_bp.post('/assets')
def create_asset():
    payload = request.get_json(silent=True) or {}

    required_fields = ['name', 'type', 'location', 'latitude', 'longitude', 'status']
    missing = [field for field in required_fields if field not in payload]
    if missing:
        return jsonify({'error': f"Missing required fields: {', '.join(missing)}"}), 400

    if not _validate_status(payload.get('status')):
        return (
            jsonify({'error': "Invalid status. Use one of: working, damaged, under_repair"}),
            400,
        )

    try:
        latitude = float(payload['latitude'])
        longitude = float(payload['longitude'])
    except (TypeError, ValueError):
        return jsonify({'error': 'Latitude and longitude must be valid numbers'}), 400

    asset = Asset(
        name=str(payload['name']).strip(),
        type=str(payload['type']).strip(),
        location=str(payload['location']).strip(),
        latitude=latitude,
        longitude=longitude,
        status=payload['status'],
    )

    db.session.add(asset)
    db.session.commit()

    return jsonify(asset.to_dict()), 201


@assets_bp.get('/assets/<int:asset_id>')
def get_asset(asset_id: int):
    asset, error = _asset_or_404(asset_id)
    if error:
        return error
    return jsonify(asset.to_dict())


@assets_bp.put('/assets/<int:asset_id>')
def update_asset_status(asset_id: int):
    asset, error = _asset_or_404(asset_id)
    if error:
        return error

    payload = request.get_json(silent=True) or {}
    status = payload.get('status')
    if not _validate_status(status):
        return (
            jsonify({'error': "Invalid status. Use one of: working, damaged, under_repair"}),
            400,
        )

    asset.status = status
    db.session.commit()

    return jsonify(asset.to_dict())


@assets_bp.get('/assets/<int:asset_id>/qr')
def get_asset_qr(asset_id: int):
    asset, error = _asset_or_404(asset_id)
    if error:
        return error

    frontend_base_url = os.environ.get('FRONTEND_BASE_URL', 'http://localhost:5173')
    asset_url = f"{frontend_base_url.rstrip('/')}/assets/{asset.id}"

    image = qrcode.make(asset_url)
    img_buffer = BytesIO()
    image.save(img_buffer, format='PNG')
    img_buffer.seek(0)

    return send_file(img_buffer, mimetype='image/png', download_name=f'asset-{asset.id}.png')
