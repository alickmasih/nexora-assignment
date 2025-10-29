# 🛒 Mock E-Commerce Shopping Cart

A full-stack shopping cart web application built with React (Vite), Flask, and SQLAlchemy. This project demonstrates a complete e-commerce flow with product browsing, cart management, and checkout functionality.

## 📋 Overview

This application provides a seamless shopping experience where users can:
- Browse through a catalog of products
- Add/remove items from their cart
- Update quantities
- Complete checkout with order confirmation
- View a detailed receipt with order summary

## 🚀 Tech Stack

### Frontend
- **React** (v18.2.0) - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Python + Flask** - Web framework
- **SQLAlchemy** - ORM
- **SQLite (default)** - Development database via `DATABASE_URL`
- **Flask-CORS** - CORS
- **python-dotenv** - Environment variables

## 📁 Project Structure

```
mock-ecom-cart/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CheckoutModal.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Checkout.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── api.js
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── .env
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Fetch all products |
| GET | `/api/products/:id` | Fetch a single product by ID |
| GET | `/api/cart` | Get cart items and calculate total |
| POST | `/api/cart` | Add item to cart (requires `productId`, optional `qty`) |
| DELETE | `/api/cart/:id` | Remove item from cart |
| PUT | `/api/cart/:id` | Update cart item quantity (requires `quantity` in body) |
| POST | `/api/cart/checkout` | Process checkout (requires `cartItems`, `name`, `email`) |

## 🛠️ Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js (16+)
- npm or yarn

### Backend Setup (Flask + SQLAlchemy)

1. Navigate to the backend directory and create a virtual environment:
   ```bash
   cd backend
   python -m venv venv
   # Windows PowerShell
   .\\venv\\Scripts\\Activate.ps1
   # or cmd.exe
   .\\venv\\Scripts\\activate.bat
   # or bash
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Create a `.env` file in the backend directory:
   ```
   PORT=5000
   DATABASE_URL=sqlite:///ecom_cart.db
   ```
   To use Postgres/MySQL, set `DATABASE_URL` accordingly.

4. Start the backend server:
   ```bash
   python app.py
   ```

5. Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend application will run on `http://localhost:3000`

## 🎯 Features

### Implemented Features
- ✅ Product catalog with grid layout
- ✅ Add/remove items from cart
- ✅ Update item quantities in cart
- ✅ Real-time cart total calculation
- ✅ Cart persistence in SQLite (via SQLAlchemy)
- ✅ Checkout with customer information
- ✅ Order receipt generation
- ✅ Responsive design with Tailwind CSS
- ✅ Smooth animations and transitions
- ✅ Loading states and error handling
- ✅ Cart badge showing item count

### Sample Products
The application comes with 8 pre-loaded sample products including:
- Wireless Mouse
- Mechanical Keyboard
- USB-C Hub
- Webcam 1080p
- Wireless Headphones
- Laptop Stand
- Monitor 27"
- Desk Lamp

## 🎨 UI/UX

- **Modern and Clean Design**: White, gray, and blue color scheme
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Smooth Transitions**: Hover effects and button animations
- **Intuitive Navigation**: Easy-to-use navbar with active page highlighting
- **Visual Feedback**: Loading states and disabled buttons

## 🔧 Technology Decisions

### Frontend Architecture
- **Vite**: Chosen for its fast development server and optimized builds
- **React Hooks**: Modern React patterns with useState and useEffect
- **React Router**: Client-side routing for SPA navigation
- **Axios**: Promise-based HTTP client for API calls
- **Tailwind CSS**: Rapid UI development with utility classes

### Backend Architecture
- **Flask**: Lightweight Python framework
- **SQLAlchemy**: ORM with simple models
- **CORS**: Enable cross-origin requests from frontend
- **RESTful API**: Standard HTTP methods for resource operations

## 🐛 Error Handling

The application includes comprehensive error handling:
- Product not found errors
- Empty cart validation
- Required field validation for checkout
- Network error handling
- Graceful loading states

## 📝 Future Enhancements

Potential improvements for production:
- User authentication and authorization
- Integration with real payment gateways
- Order history and tracking
- Product reviews and ratings
- Search and filter functionality
- Admin panel for product management
- Email notifications
- JWT-based session management

## 👨‍💻 Development

### Running the Application
1. Start the backend server: `cd backend && python app.py`
2. Start the frontend server: `cd frontend && npm run dev`
3. Access the application at `http://localhost:3000`

### Building for Production
```bash
cd frontend
npm run build
```

## 📄 License

This project is built for internship screening purposes.

## 👤 Contact

For questions or contributions, please contact the development team.

---

**Built with ❤️ using React, Flask, and SQLAlchemy**

