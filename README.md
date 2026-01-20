# Express Starter

A simple Express.js boilerplate with **Model-Service-Controller** pattern using **mysql2** (raw queries, no ORM).

## 📁 Project Structure

```
src/
├── config/
│   └── database.js       # MySQL2 pool connection
├── controllers/
│   └── userController.js # Handle request/response
├── services/
│   └── userService.js    # Business logic
├── models/
│   └── userModel.js      # Raw SQL queries
├── routes/
│   ├── index.js          # Route aggregator
│   └── userRoutes.js     # User endpoints
├── middlewares/
│   ├── authMiddleware.js # JWT auth & authorization
│   └── errorHandler.js   # Global error handler
├── utils/
│   └── responseHelper.js # Standardized API response
├── validations/
│   └── userValidation.js # Request validation
└── app.js                # Entry point
```

## 🚀 Quick Start

```bash
# Clone
git clone <repo-url>
cd express-starter

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Run database migration
mysql -u root -p < database/migration.sql

# Start development server
npm run dev
```

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | Login |
| GET | `/api/users/profile` | Get current user (auth required) |

### Users (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users (paginated) |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## 🔧 Response Format

### Success
```json
{
  "success": true,
  "message": "Success",
  "data": { ... }
}
```

### Paginated
```json
{
  "success": true,
  "message": "Success",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

### Error
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

## 🔐 Authentication

Add JWT token to request header:
```
Authorization: Bearer <token>
```

## 📝 Adding New Module

1. Create `src/models/newModel.js`
2. Create `src/services/newService.js`
3. Create `src/controllers/newController.js`
4. Create `src/routes/newRoutes.js`
5. Register in `src/routes/index.js`

## 📦 Dependencies

- **express** - Web framework
- **mysql2** - MySQL client
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - CORS middleware
- **dotenv** - Environment variables

## License

MIT
