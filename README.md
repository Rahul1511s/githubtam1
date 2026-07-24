# PG Finder Backend API

A comprehensive Node.js/Express REST API for a PG (Paying Guest) accommodation finder platform with multi-role authentication and authorization.

## Features

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Tenant, Owner, Admin)
- Password hashing with bcrypt
- Rate limiting on sensitive endpoints
- Input validation and sanitization
- Helmet security headers
- CORS configuration

### 👤 User Roles

#### Tenant
- Search and filter PG listings
- Send booking requests
- Submit reviews and ratings
- File complaints
- View booking history

#### Owner
- Create and manage PG listings
- Accept/reject booking requests
- View reviews and complaints
- Resolve complaints
- Message tenants

#### Admin
- Platform metrics and analytics
- User management (suspend/activate/delete)
- Listing management
- Complaint oversight
- Audit logs

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Security**: bcryptjs, helmet, express-rate-limit
- **Validation**: express-validator

## Installation

1. **Clone the repository**
   ```bash
   cd pg_project_1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

   Update the following in `.env`:
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Strong secret key for JWT signing
   - `GOOGLE_MAPS_API_KEY`: Your Google Maps API key (get from [Google Cloud Console](https://console.cloud.google.com/))
   - Other configuration as needed

4. **Create admin user**
   ```bash
   npm run seed:admin
   ```

5. **Start the server**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register/tenant` - Register as tenant
- `POST /api/auth/register/owner` - Register as owner
- `POST /api/auth/login` - Login (all roles)
- `GET /api/auth/me` - Get current user profile

### Tenant Endpoints
- `GET /api/pg` - Get all PG listings (with filters)
- `GET /api/pg/nearby` - **NEW** Get PG listings near a location (workplace proximity)
- `GET /api/pg/:id` - Get single PG listing
- `POST /api/requests` - Send booking request
- `GET /api/requests` - Get my booking requests
- `POST /api/reviews` - Submit review
- `GET /api/reviews` - Get reviews
- `POST /api/complaints` - File complaint
- `GET /api/complaints` - Get my complaints

### Owner Endpoints
- `POST /api/owner/listings` - Create PG listing
- `GET /api/owner/listings` - Get my listings
- `PUT /api/owner/listings/:id` - Update listing
- `DELETE /api/owner/listings/:id` - Delete listing
- `GET /api/owner/requests` - Get booking requests
- `POST /api/owner/requests/:id/accept` - Accept request
- `POST /api/owner/requests/:id/reject` - Reject request
- `GET /api/owner/reviews` - Get reviews for my listings
- `GET /api/owner/complaints` - Get complaints
- `PUT /api/owner/complaints/:id/resolve` - Resolve complaint
- `POST /api/owner/messages` - Send message
- `GET /api/owner/messages` - Get messages

### Admin Endpoints
- `GET /api/admin/metrics` - Platform metrics
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users/:id/suspend` - Suspend user
- `POST /api/admin/users/:id/activate` - Activate user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/listings` - Get all listings
- `DELETE /api/admin/listings/:id` - Delete listing
- `GET /api/admin/complaints` - Get all complaints
- `PUT /api/admin/complaints/:id` - Update complaint
- `GET /api/admin/logs` - Get audit logs

## Project Structure

```
pg_project_1/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── tenantController.js   # Tenant operations
│   ├── ownerController.js    # Owner operations
│   └── adminController.js    # Admin operations
├── middleware/
│   ├── auth.js              # JWT authentication
│   ├── authorize.js         # Role-based authorization
│   ├── validate.js          # Input validation
│   └── errorHandler.js      # Error handling
├── models/
│   ├── User.js              # User schema
│   ├── PGListing.js         # PG listing schema
│   ├── BookingRequest.js    # Booking request schema
│   ├── Review.js            # Review schema
│   ├── Complaint.js         # Complaint schema
│   ├── Message.js           # Message schema
│   └── AuditLog.js          # Audit log schema
├── routes/
│   ├── auth.js              # Auth routes
│   ├── tenant.js            # Tenant routes
│   ├── owner.js             # Owner routes
│   └── admin.js             # Admin routes
├── seeds/
│   └── adminSeed.js         # Admin user seeding
├── utils/
│   └── jwt.js               # JWT utilities
├── .env                     # Environment variables
├── .env.example             # Environment template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
└── server.js               # Main application file
```

## Security Features

- **Password Security**: Passwords are hashed using bcrypt before storage
- **JWT Authentication**: Stateless authentication with token expiration
- **Role-Based Access**: Endpoints protected by role verification
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: All inputs validated and sanitized
- **Security Headers**: Helmet middleware for HTTP headers
- **CORS**: Configurable cross-origin resource sharing

## Development

### Running in Development Mode
```bash
npm run dev
```
Uses nodemon for auto-restart on file changes.

### Environment Variables
See `.env.example` for all available configuration options.

## License

ISC
