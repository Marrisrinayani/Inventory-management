from flask import Blueprint, request, jsonify
from models import db, Product, StockMovement

bp = Blueprint('api', __name__, url_prefix='/api')

@bp.route('/products', methods=['GET'])
def list_products():
    ps = Product.query.all()
    return jsonify([{
        'id': p.id,
        'sku': p.sku,
        'name': p.name,
        'description': p.description,
        'price': p.price,
        'quantity': p.quantity,
        'reorder_level': p.reorder_level
    } for p in ps])

@bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    p = Product.query.get_or_404(product_id)
    return jsonify({'id': p.id, 'sku': p.sku, 'name': p.name, 'description': p.description, 'price': p.price, 'quantity': p.quantity})

@bp.route('/products', methods=['POST'])
def create_product():
    data = request.get_json() or {}
    if not data.get('sku') or not data.get('name'):
        return jsonify({'error': 'sku and name required'}), 400
    p = Product(sku=data['sku'], name=data['name'], description=data.get('description'), price=float(data.get('price',0)), quantity=int(data.get('quantity',0)), reorder_level=int(data.get('reorder_level',5)))
    db.session.add(p)
    db.session.commit()
    return jsonify({'id': p.id}), 201

@bp.route('/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    p = Product.query.get_or_404(product_id)
    data = request.get_json() or {}
    p.name = data.get('name', p.name)
    p.description = data.get('description', p.description)
    p.price = float(data.get('price', p.price))
    p.quantity = int(data.get('quantity', p.quantity))
    p.reorder_level = int(data.get('reorder_level', p.reorder_level))
    db.session.commit()
    return jsonify({'ok': True})

@bp.route('/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    p = Product.query.get_or_404(product_id)
    db.session.delete(p)
    db.session.commit()
    return jsonify({'ok': True})

@bp.route('/products/<int:product_id>/stock', methods=['POST'])
def adjust_stock(product_id):
    p = Product.query.get_or_404(product_id)
    data = request.get_json() or {}
    change = int(data.get('change',0))
    reason = data.get('reason','')
    p.quantity += change
    sm = StockMovement(product_id=p.id, change=change, reason=reason)
    db.session.add(sm)
    db.session.commit()
    return jsonify({'id': sm.id, 'new_quantity': p.quantity})

@bp.route('/products/<int:product_id>/movements', methods=['GET'])
def product_movements(product_id):
    p = Product.query.get_or_404(product_id)
    ms = StockMovement.query.filter_by(product_id=product_id).order_by(StockMovement.created_at.desc()).all()
    return jsonify([{'id': m.id, 'change': m.change, 'reason': m.reason, 'created_at': m.created_at.isoformat()} for m in ms])
