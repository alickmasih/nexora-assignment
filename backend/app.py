from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///ecom_cart.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)


# Models
class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    price = db.Column(db.Float, nullable=False)
    image = db.Column(db.String(500), nullable=False)
    description = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            '_id': str(self.id),
            'id': self.id,
            'name': self.name,
            'price': self.price,
            'image': self.image,
            'description': self.description,
            'created_at': self.created_at.isoformat()
        }


class Cart(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        items = CartItem.query.filter_by(cart_id=self.id).all()
        total = sum(item.quantity * item.product.price for item in items if item.product)
        return {
            '_id': str(self.id),
            'id': self.id,
            'items': [item.to_dict() for item in items],
            'total': round(total, 2),
            'created_at': self.created_at.isoformat()
        }


class CartItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    cart_id = db.Column(db.Integer, db.ForeignKey('cart.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('product.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False, default=1)
    
    product = db.relationship('Product', lazy=True)
    cart = db.relationship('Cart', lazy=True)
    
    def to_dict(self):
        return {
            '_id': str(self.id),
            'id': self.id,
            'productId': self.product.to_dict() if self.product else None,
            'quantity': self.quantity
        }


# Routes
@app.route('/', methods=['GET'])
def index():
    return jsonify({'message': 'Mock E-Commerce Cart API is running'})


# Product routes
@app.route('/api/products', methods=['GET'])
def get_products():
    products = Product.query.all()
    return jsonify([product.to_dict() for product in products])


@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'message': 'Product not found'}), 404
    return jsonify(product.to_dict())


# Cart routes
@app.route('/api/cart', methods=['GET'])
def get_cart():
    cart = Cart.query.first()
    if not cart:
        cart = Cart()
        db.session.add(cart)
        db.session.commit()
    
    return jsonify(cart.to_dict())


@app.route('/api/cart', methods=['POST'])
def add_to_cart():
    data = request.get_json()
    product_id = data.get('productId')
    qty = data.get('qty', 1)
    
    if not product_id:
        return jsonify({'message': 'Product ID is required'}), 400
    
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'message': 'Product not found'}), 404
    
    # Get or create cart
    cart = Cart.query.first()
    if not cart:
        cart = Cart()
        db.session.add(cart)
        db.session.commit()
    
    # Check if item already exists in cart
    existing_item = CartItem.query.filter_by(
        cart_id=cart.id,
        product_id=product_id
    ).first()
    
    if existing_item:
        existing_item.quantity += qty
    else:
        new_item = CartItem(
            cart_id=cart.id,
            product_id=product_id,
            quantity=qty
        )
        db.session.add(new_item)
    
    db.session.commit()
    
    return jsonify({'message': 'Item added to cart', 'cart': cart.to_dict()})


@app.route('/api/cart/<int:item_id>', methods=['DELETE'])
def remove_from_cart(item_id):
    item = CartItem.query.get(item_id)
    if not item:
        return jsonify({'message': 'Cart item not found'}), 404
    
    db.session.delete(item)
    db.session.commit()
    
    cart = Cart.query.first()
    return jsonify({'message': 'Item removed from cart', 'cart': cart.to_dict()})


@app.route('/api/cart/<int:item_id>', methods=['PUT'])
def update_cart_item(item_id):
    data = request.get_json()
    quantity = data.get('quantity')
    
    if not quantity or quantity < 1:
        return jsonify({'message': 'Valid quantity is required'}), 400
    
    item = CartItem.query.get(item_id)
    if not item:
        return jsonify({'message': 'Cart item not found'}), 404
    
    item.quantity = quantity
    db.session.commit()
    
    cart = Cart.query.first()
    return jsonify({'message': 'Cart updated', 'cart': cart.to_dict()})


@app.route('/api/cart/checkout', methods=['POST'])
def checkout():
    data = request.get_json()
    cart_items = data.get('cartItems', [])
    name = data.get('name')
    email = data.get('email')
    
    if not cart_items or len(cart_items) == 0:
        return jsonify({'message': 'Cart is empty'}), 400
    
    if not name or not email:
        return jsonify({'message': 'Name and email are required'}), 400
    
    # Calculate total
    total = 0
    checkout_items = []
    
    for item_data in cart_items:
        product_id = item_data.get('productId') if isinstance(item_data.get('productId'), int) else item_data.get('productId', {}).get('id')
        quantity = item_data.get('quantity', 1)
        
        product = Product.query.get(product_id)
        if product:
            subtotal = product.price * quantity
            total += subtotal
            checkout_items.append({
                'productId': product.to_dict(),
                'quantity': quantity
            })
    
    # Create receipt
    receipt = {
        'orderId': f'ORDER-{int(datetime.utcnow().timestamp() * 1000)}',
        'customerName': name,
        'customerEmail': email,
        'items': checkout_items,
        'total': f'{total:.2f}',
        'timestamp': datetime.utcnow().isoformat(),
        'status': 'completed',
        'paymentMethod': 'Mock Payment'
    }
    
    # Clear cart
    cart = Cart.query.first()
    if cart:
        CartItem.query.filter_by(cart_id=cart.id).delete()
        db.session.commit()
    
    return jsonify(receipt)


def initialize_products():
    """Initialize database with sample products if empty"""
    if Product.query.count() == 0:
        sample_products = [
            Product(
                name='Wireless Mouse',
                price=29.99,
                image='https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
                description='Ergonomic wireless mouse with precision tracking'
            ),
            Product(
                name='Mechanical Keyboard',
                price=89.99,
                image='https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
                description='RGB mechanical keyboard with customizable keys'
            ),
            Product(
                name='USB-C Hub',
                price=39.99,
                image='https://images.unsplash.com/photo-1625472603517-1b0dc72846ab?w=400',
                description='Multi-port USB-C hub with HDMI and USB 3.0'
            ),
            Product(
                name='Webcam 1080p',
                price=49.99,
                image='https://images.unsplash.com/photo-1587825142944-bab8e9909c16?w=400',
                description='High-quality HD webcam with auto-focus'
            ),
            Product(
                name='Wireless Headphones',
                price=79.99,
                image='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
                description='Noise-cancelling wireless headphones'
            ),
            Product(
                name='Laptop Stand',
                price=34.99,
                image='https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
                description='Adjustable aluminum laptop stand'
            ),
            Product(
                name='Monitor 27"',
                price=249.99,
                image='https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
                description='4K Ultra HD monitor with slim bezels'
            ),
            Product(
                name='Desk Lamp',
                price=24.99,
                image='https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
                description='LED desk lamp with adjustable brightness'
            )
        ]
        
        db.session.add_all(sample_products)
        db.session.commit()
        print('Sample products initialized')


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        initialize_products()
    
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, port=port)

