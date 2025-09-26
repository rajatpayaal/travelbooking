# 🗄️ Backend CRUD Operations Documentation

This document provides a comprehensive overview of all CRUD (Create, Read, Update, Delete) operations available in the Travel Booking Platform backend.

## 📋 **API Endpoints Overview**

### **Base URL**: `http://localhost:5000/api`

---

## 🔐 **1. USER MANAGEMENT** (`/api/users`)

### **CREATE Operations**

#### **1.1 User Registration**
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com", 
  "password": "password123",
  "phone": "+1234567890",
  "role": "user" // optional: "user" | "admin"
}
```

**Validation Rules:**
- `name`: required, string
- `email`: required, valid email format
- `password`: required, string
- `phone`: required, string
- `role`: optional, enum ['user', 'admin']

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully"
}
```

#### **1.2 User Login**
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Validation Rules:**
- `email`: required, valid email format
- `password`: required, string

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### **1.3 Admin Login**
```http
POST /api/users/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Validation Rules:**
- `email`: required, valid email format
- `password`: required, string

**Response:**
```json
{
  "success": true,
  "message": "Admin login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### **READ Operations**

#### **1.4 Get User Profile**
```http
GET /api/users/profile
Authorization: Bearer <jwt_token>
```

**Access Control:** User role only

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **UPDATE Operations**

#### **1.5 Update User Profile**
```http
PUT /api/users/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "John Smith",
  "phone": "+0987654321"
}
```

**Access Control:** User role only

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "user_id",
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "+0987654321",
    "role": "user",
    "isActive": true,
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🚌 **2. TRIP MANAGEMENT** (`/api/trips`)

### **CREATE Operations**

#### **2.1 Create Trip**
```http
POST /api/trips
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "from": "New York",
  "to": "Boston",
  "departureTime": "2024-12-01T10:00:00.000Z",
  "arrivalTime": "2024-12-01T14:00:00.000Z",
  "transportType": "Flight",
  "pricePerSeat": 150,
  "totalSeats": 50,
  "imageUrl": "https://example.com/image.jpg" // optional
}
```

**Access Control:** Admin role only

**Validation Rules:**
- `from`: required, string
- `to`: required, string
- `departureTime`: required, valid date
- `arrivalTime`: required, valid date
- `transportType`: required, enum ['Flight', 'Train', 'Bus']
- `pricePerSeat`: required, number, min: 0
- `totalSeats`: required, number, min: 1
- `imageUrl`: optional, string

**Response:**
```json
{
  "success": true,
  "message": "Trip created successfully",
  "trip": {
    "_id": "trip_id",
    "from": "New York",
    "to": "Boston",
    "departureTime": "2024-12-01T10:00:00.000Z",
    "arrivalTime": "2024-12-01T14:00:00.000Z",
    "transportType": "Flight",
    "pricePerSeat": 150,
    "totalSeats": 50,
    "seats": [],
    "imageUrl": "https://example.com/image.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **READ Operations**

#### **2.2 Get All Trips**
```http
GET /api/trips?from=New York&to=Boston&date=2024-12-01
```

**Access Control:** Public

**Query Parameters:**
- `from`: optional, filter by departure city
- `to`: optional, filter by arrival city
- `date`: optional, filter by departure date

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "trip_id",
      "from": "New York",
      "to": "Boston",
      "departureTime": "2024-12-01T10:00:00.000Z",
      "arrivalTime": "2024-12-01T14:00:00.000Z",
      "transportType": "Flight",
      "pricePerSeat": 150,
      "totalSeats": 50,
      "seats": [],
      "imageUrl": "https://example.com/image.jpg",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### **2.3 Get Trip by ID**
```http
GET /api/trips/:tripId
```

**Access Control:** Public

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "trip_id",
    "from": "New York",
    "to": "Boston",
    "departureTime": "2024-12-01T10:00:00.000Z",
    "arrivalTime": "2024-12-01T14:00:00.000Z",
    "transportType": "Flight",
    "pricePerSeat": 150,
    "totalSeats": 50,
    "seats": [],
    "imageUrl": "https://example.com/image.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **UPDATE Operations**

#### **2.4 Update Trip**
```http
PUT /api/trips/:tripId
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "from": "New York",
  "to": "Boston",
  "departureTime": "2024-12-01T11:00:00.000Z",
  "arrivalTime": "2024-12-01T15:00:00.000Z",
  "transportType": "Flight",
  "pricePerSeat": 175,
  "totalSeats": 60,
  "imageUrl": "https://example.com/new-image.jpg"
}
```

**Access Control:** Admin role only

**Response:**
```json
{
  "success": true,
  "message": "Trip updated successfully",
  "trip": {
    "_id": "trip_id",
    "from": "New York",
    "to": "Boston",
    "departureTime": "2024-12-01T11:00:00.000Z",
    "arrivalTime": "2024-12-01T15:00:00.000Z",
    "transportType": "Flight",
    "pricePerSeat": 175,
    "totalSeats": 60,
    "seats": [],
    "imageUrl": "https://example.com/new-image.jpg",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **DELETE Operations**

#### **2.5 Delete Trip**
```http
DELETE /api/trips/:tripId
Authorization: Bearer <admin_token>
```

**Access Control:** Admin role only

**Response:**
```json
{
  "success": true,
  "message": "Trip deleted successfully"
}
```

---

## 🎫 **3. BOOKING MANAGEMENT** (`/api/bookings`)

### **CREATE Operations**

#### **3.1 Create Booking**
```http
POST /api/bookings
Authorization: Bearer <user_token>
Content-Type: application/json

{
  "tripId": "trip_id",
  "seatCodes": ["A1", "A2", "B3"]
}
```

**Access Control:** User role only

**Validation Rules:**
- `tripId`: required, string (valid trip ID)
- `seatCodes`: required, array of strings

**Response:**
```json
{
  "success": true,
  "message": "Booking created. Proceed to payment.",
  "booking": {
    "_id": "booking_id",
    "user": "user_id",
    "trip": "trip_id",
    "seatCodes": ["A1", "A2", "B3"],
    "status": "pending",
    "qrVerified": false,
    "totalAmount": 450,
    "paymentStatus": "unpaid",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **READ Operations**

#### **3.2 Get All Bookings (Admin)**
```http
GET /api/bookings
Authorization: Bearer <admin_token>
```

**Access Control:** Admin role only

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "booking_id",
      "user": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "trip": {
        "_id": "trip_id",
        "from": "New York",
        "to": "Boston",
        "departureTime": "2024-12-01T10:00:00.000Z",
        "arrivalTime": "2024-12-01T14:00:00.000Z",
        "transportType": "Flight"
      },
      "seatCodes": ["A1", "A2"],
      "status": "confirmed",
      "qrVerified": true,
      "totalAmount": 300,
      "paymentStatus": "paid",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### **3.3 Get My Bookings (User)**
```http
GET /api/bookings/me/list
Authorization: Bearer <user_token>
```

**Access Control:** User role only

**Response:**
```json
{
  "success": true,
  "data": {
    "upcoming": [
      {
        "_id": "booking_id",
        "trip": {
          "_id": "trip_id",
          "from": "New York",
          "to": "Boston",
          "departureTime": "2024-12-01T10:00:00.000Z",
          "arrivalTime": "2024-12-01T14:00:00.000Z",
          "transportType": "Flight"
        },
        "seatCodes": ["A1", "A2"],
        "status": "confirmed",
        "totalAmount": 300,
        "paymentStatus": "paid",
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "past": []
  }
}
```

#### **3.4 Get Booking by ID**
```http
GET /api/bookings/:id
Authorization: Bearer <token>
```

**Access Control:** User (own bookings) or Admin (all bookings)

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "booking_id",
    "user": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "trip": {
      "_id": "trip_id",
      "from": "New York",
      "to": "Boston",
      "departureTime": "2024-12-01T10:00:00.000Z",
      "arrivalTime": "2024-12-01T14:00:00.000Z",
      "transportType": "Flight"
    },
    "seatCodes": ["A1", "A2"],
    "status": "confirmed",
    "qrVerified": true,
    "totalAmount": 300,
    "paymentStatus": "paid",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### **3.5 Get Ticket Details**
```http
GET /api/bookings/:id/ticket
Authorization: Bearer <user_token>
```

**Access Control:** User role only (own bookings)

**Response:**
```json
{
  "success": true,
  "ticket": {
    "bookingId": "booking_id",
    "status": "confirmed",
    "bookedAt": "2024-01-01T00:00:00.000Z",
    "user": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "trip": {
      "from": "New York",
      "to": "Boston",
      "departureTime": "2024-12-01T10:00:00.000Z",
      "arrivalTime": "2024-12-01T14:00:00.000Z",
      "transportType": "Flight"
    },
    "seatCodes": ["A1", "A2"],
    "totalAmount": 300
  }
}
```

#### **3.6 Download Ticket PDF**
```http
GET /api/bookings/:id/ticket.pdf
Authorization: Bearer <user_token>
```

**Access Control:** User role only (own bookings)

**Response:** PDF file download

### **UPDATE Operations**

#### **3.7 Update Booking Status**
```http
PUT /api/bookings/:id
Authorization: Bearer <user_token>
Content-Type: application/json

{
  "status": "cancelled"
}
```

**Access Control:** User role only (own bookings)

**Validation Rules:**
- `status`: required, enum ['pending', 'confirmed', 'cancelled']

**Response:**
```json
{
  "success": true,
  "message": "Booking updated successfully",
  "booking": {
    "_id": "booking_id",
    "status": "cancelled",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **DELETE Operations**

#### **3.8 Delete Booking**
```http
DELETE /api/bookings/:id
Authorization: Bearer <admin_token>
```

**Access Control:** Admin role only

**Response:**
```json
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

---

## 💳 **4. PAYMENT MANAGEMENT** (`/api/payments`)

### **CREATE Operations**

#### **4.1 Create Payment (Card)**
```http
POST /api/payments
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookingId": "booking_id",
  "method": "card",
  "cardDetails": {
    "cardNumber": "4111111111111111",
    "cardholderName": "John Doe",
    "expiryDate": "12/25",
    "cvv": "123"
  }
}
```

**Access Control:** Authenticated users

**Validation Rules:**
- `bookingId`: required, string (valid booking ID)
- `method`: required, enum ['card', 'wallet']
- `cardDetails`: required when method is 'card'
- `walletProvider`: required when method is 'wallet'

**Response:**
```json
{
  "success": true,
  "message": "Payment successful",
  "payment": {
    "_id": "payment_id",
    "booking": "booking_id",
    "user": "user_id",
    "method": "card",
    "cardDetails": {
      "cardNumber": "****1111",
      "cardholderName": "John Doe",
      "expiryDate": "12/25"
    },
    "amount": 300,
    "currency": "USD",
    "status": "completed",
    "transactionId": "txn_123456789",
    "paidAt": "2024-01-01T00:00:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### **4.2 Create Payment (Digital Wallet)**
```http
POST /api/payments
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookingId": "booking_id",
  "method": "wallet",
  "walletProvider": "paypal"
}
```

**Access Control:** Authenticated users

**Response:**
```json
{
  "success": true,
  "message": "Payment successful",
  "payment": {
    "_id": "payment_id",
    "booking": "booking_id",
    "user": "user_id",
    "method": "wallet",
    "walletProvider": "paypal",
    "amount": 300,
    "currency": "USD",
    "status": "completed",
    "transactionId": "txn_123456789",
    "paidAt": "2024-01-01T00:00:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### **READ Operations**

#### **4.3 Get Payment by Booking ID**
```http
GET /api/payments/by-booking/:bookingId
Authorization: Bearer <token>
```

**Access Control:** Authenticated users (own payments)

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "payment_id",
    "booking": "booking_id",
    "user": "user_id",
    "method": "card",
    "cardDetails": {
      "cardNumber": "****1111",
      "cardholderName": "John Doe",
      "expiryDate": "12/25"
    },
    "amount": 300,
    "currency": "USD",
    "status": "completed",
    "transactionId": "txn_123456789",
    "paidAt": "2024-01-01T00:00:00.000Z",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🔒 **5. AUTHENTICATION & AUTHORIZATION**

### **JWT Token Structure**
```json
{
  "id": "user_id",
  "role": "user" | "admin",
  "iat": 1640995200,
  "exp": 1641600000
}
```

### **Access Control Matrix**

| Endpoint | Public | User | Admin |
|----------|--------|------|-------|
| POST /users/register | ✅ | - | - |
| POST /users/login | ✅ | - | - |
| POST /users/admin/login | ✅ | - | - |
| GET /users/profile | - | ✅ | - |
| PUT /users/profile | - | ✅ | - |
| GET /trips | ✅ | - | - |
| GET /trips/:id | ✅ | - | - |
| POST /trips | - | - | ✅ |
| PUT /trips/:id | - | - | ✅ |
| DELETE /trips/:id | - | - | ✅ |
| POST /bookings | - | ✅ | - |
| GET /bookings | - | - | ✅ |
| GET /bookings/me/list | - | ✅ | - |
| GET /bookings/:id | - | ✅* | ✅ |
| PUT /bookings/:id | - | ✅* | - |
| DELETE /bookings/:id | - | - | ✅ |
| GET /bookings/:id/ticket | - | ✅* | - |
| GET /bookings/:id/ticket.pdf | - | ✅* | - |
| POST /payments | - | ✅ | - |
| GET /payments/by-booking/:id | - | ✅* | - |

*Own resources only

---

## 📊 **6. DATA MODELS**

### **User Model**
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String (required),
  role: String (enum: ['user', 'admin'], default: 'user'),
  bookings: [ObjectId] (ref: 'Booking'),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### **Trip Model**
```javascript
{
  _id: ObjectId,
  from: String (required),
  to: String (required),
  departureTime: Date (required),
  arrivalTime: Date (required),
  transportType: String (enum: ['Flight', 'Train', 'Bus']),
  pricePerSeat: Number (required),
  totalSeats: Number (required),
  seats: [{
    code: String (required),
    isBooked: Boolean (default: false)
  }],
  imageUrl: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### **Booking Model**
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User', required),
  trip: ObjectId (ref: 'Trip', required),
  seatCodes: [String] (required),
  status: String (enum: ['pending', 'confirmed', 'cancelled'], default: 'pending'),
  qrVerified: Boolean (default: false),
  totalAmount: Number (required),
  paymentStatus: String (enum: ['unpaid', 'paid', 'failed'], default: 'unpaid'),
  createdAt: Date,
  updatedAt: Date
}
```

### **Payment Model**
```javascript
{
  _id: ObjectId,
  booking: ObjectId (ref: 'Booking', required),
  user: ObjectId (ref: 'User', required),
  method: String (enum: ['card', 'wallet'], required),
  cardDetails: Object (required if method === 'card'),
  walletProvider: String (required if method === 'wallet'),
  amount: Number (required),
  currency: String (default: 'USD'),
  status: String (enum: ['pending', 'completed', 'failed'], default: 'pending'),
  transactionId: String (required),
  paidAt: Date (default: Date.now),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 **7. ERROR HANDLING**

### **Common Error Responses**

#### **400 Bad Request (Validation Error)**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "location": "body",
      "error": "email"
    }
  ]
}
```

#### **401 Unauthorized**
```json
{
  "success": false,
  "message": "No token provided"
}
```

#### **403 Forbidden**
```json
{
  "success": false,
  "message": "Access denied"
}
```

#### **404 Not Found**
```json
{
  "success": false,
  "message": "Resource not found"
}
```

#### **500 Internal Server Error**
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 🔧 **8. VALIDATION RULES**

### **Available Validators**
- `required`: Field must be present and not empty
- `string`: Value must be a string
- `number`: Value must be a number
- `boolean`: Value must be a boolean
- `email`: Value must be a valid email format
- `date`: Value must be a valid date
- `enum`: Value must be one of the specified options
- `min`: Number must be greater than or equal to specified value

### **Validation Examples**
```javascript
// Required string
{ name: { in: 'body', rules: ['required', 'string'] } }

// Required email
{ email: { in: 'body', rules: ['required', 'email'] } }

// Optional number with minimum value
{ price: { in: 'body', rules: ['number', { min: 0 }] } }

// Required enum
{ status: { in: 'body', rules: ['required', { enum: ['pending', 'confirmed', 'cancelled'] }] } }
```

This comprehensive documentation covers all CRUD operations available in the Travel Booking Platform backend, including authentication, authorization, validation, and error handling.
