# San Pedro Beach Resort - API Documentation

## 🌐 Base URL

```
Production:  https://spbr-booking.vercel.app/api/v1
Development: http://localhost:3000/api/v1
```

## 🔐 Authentication

Currently implementing session-based authentication. All endpoints will require authentication in Phase 3.

```typescript
// Future Authentication Headers
interface AuthHeaders {
  'Authorization': 'Bearer <token>'
  'X-Resort-ID': 'spbr-main'
}
```

## 📊 Standard Response Format

All API endpoints follow this response structure:

```typescript
interface APIResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: any
  }
  metadata?: {
    page?: number
    limit?: number
    total?: number
    fiscalYear?: string
  }
}

// Example Success Response
{
  "success": true,
  "data": { /* response data */ },
  "metadata": {
    "page": 1,
    "limit": 20,
    "total": 150
  }
}

// Example Error Response
{
  "success": false,
  "error": {
    "code": "UNIT_NOT_AVAILABLE",
    "message": "The selected unit is not available for the requested dates",
    "details": {
      "unitId": "unit-123",
      "conflictingBooking": "booking-456"
    }
  }
}
```

## 🏠 Units API

### List Units
```http
GET /api/v1/units
```

**Query Parameters:**
- `category` (optional): Filter by unit category
- `status` (optional): Filter by availability status
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)

**Response:**
```typescript
interface UnitsResponse {
  success: true
  data: {
    id: string
    name: string
    number: string
    status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE' | 'OUT_OF_ORDER'
    unitType: {
      id: string
      name: string
      category: 'ROOM' | 'COTTAGE' | 'HALL' | 'DORM' | 'FAMILY_ROOM'
      capacity: number
      baseRate: number
    }
  }[]
}
```

### Get Unit Details
```http
GET /api/v1/units/:id
```

**Response:**
```typescript
interface UnitResponse {
  success: true
  data: {
    id: string
    name: string
    number: string
    status: string
    notes?: string
    unitType: UnitType
    currentBookings: Booking[]
    upcomingBookings: Booking[]
  }
}
```

### Check Unit Availability
```http
GET /api/v1/units/:id/availability
```

**Query Parameters:**
- `checkIn` (required): ISO date string
- `checkOut` (required): ISO date string

**Response:**
```typescript
interface AvailabilityResponse {
  success: true
  data: {
    available: boolean
    conflicts?: {
      bookingId: string
      guestName: string
      checkIn: string
      checkOut: string
    }[]
    suggestedAlternatives?: {
      unitId: string
      unitName: string
      unitType: string
    }[]
  }
}
```

## 💰 Rates API

### Calculate Rate
```http
POST /api/v1/rates/calculate
```

**Request Body:**
```typescript
interface RateCalculationRequest {
  unitTypeId: string
  checkIn: string // ISO date
  checkOut: string // ISO date
  guestCount?: number
}
```

**Response:**
```typescript
interface RateCalculationResponse {
  success: true
  data: {
    baseRate: number
    appliedRate: number
    rateType: 'DAY_RATE' | 'NIGHT_RATE' | 'FULL_DAY'
    ratePeriod: 'WEEKDAY' | 'WEEKEND' | 'HOLIDAY'
    breakdown: {
      nights: number
      baseAmount: number
      weekendPremium: number
      seasonalAdjustment: number
      totalAmount: number
    }
    applicableRates: {
      id: string
      name: string
      amount: number
      type: string
    }[]
  }
}
```

### List Rates for Unit Type
```http
GET /api/v1/rates/unit-type/:unitTypeId
```

**Response:**
```typescript
interface UnitTypeRatesResponse {
  success: true
  data: {
    unitType: UnitType
    rates: {
      id: string
      name: string
      type: string
      period: string
      amount: number
      hours?: number
      validFrom?: string
      validTo?: string
      daysOfWeek: number[]
      isActive: boolean
    }[]
  }
}
```

## 📅 Bookings API

### List Bookings
```http
GET /api/v1/bookings
```

**Query Parameters:**
- `status` (optional): Filter by booking status
- `unitId` (optional): Filter by unit
- `checkIn` (optional): Filter by check-in date
- `checkOut` (optional): Filter by check-out date
- `guestName` (optional): Search by guest name
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```typescript
interface BookingsResponse {
  success: true
  data: {
    id: string
    guestName: string
    guestPhone?: string
    guestEmail?: string
    guestCount: number
    checkIn: string
    checkOut: string
    status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED'
    paymentStatus: 'PENDING' | 'PARTIAL' | 'PAID' | 'REFUNDED'
    totalAmount: number
    unit: {
      id: string
      name: string
      number: string
    }
    rate: {
      id: string
      name: string
      type: string
    }
  }[]
}
```

### Create Booking
```http
POST /api/v1/bookings
```

**Request Body:**
```typescript
interface CreateBookingRequest {
  guestName: string
  guestPhone?: string
  guestEmail?: string
  guestCount: number
  checkIn: string // ISO date
  checkOut: string // ISO date
  unitId: string
  rateId: string
  notes?: string
  discount?: number
  extras?: number
}
```

**Response:**
```typescript
interface CreateBookingResponse {
  success: true
  data: {
    id: string
    guestName: string
    checkIn: string
    checkOut: string
    totalAmount: number
    status: string
    paymentStatus: string
    confirmationNumber: string
  }
}
```

### Update Booking
```http
PUT /api/v1/bookings/:id
```

**Request Body:** (Partial update supported)
```typescript
interface UpdateBookingRequest {
  guestName?: string
  guestPhone?: string
  guestEmail?: string
  guestCount?: number
  status?: BookingStatus
  paymentStatus?: PaymentStatus
  notes?: string
  discount?: number
  extras?: number
}
```

### Check-in Process
```http
POST /api/v1/bookings/:id/checkin
```

**Request Body:**
```typescript
interface CheckinRequest {
  actualCheckIn?: string // ISO date, defaults to now
  guestCount?: number // If different from booking
  notes?: string
}
```

**Response:**
```typescript
interface CheckinResponse {
  success: true
  data: {
    bookingId: string
    status: 'CHECKED_IN'
    checkinTime: string
    roomAssignment: {
      unitId: string
      unitName: string
      unitNumber: string
    }
    welcomePackage?: {
      wifiPassword: string
      amenities: string[]
      policies: string[]
    }
  }
}
```

### Check-out Process
```http
POST /api/v1/bookings/:id/checkout
```

**Request Body:**
```typescript
interface CheckoutRequest {
  actualCheckOut?: string // ISO date, defaults to now
  additionalCharges?: {
    description: string
    amount: number
  }[]
  notes?: string
}
```

## 💵 Transactions API

### List Transactions
```http
GET /api/v1/transactions
```

**Query Parameters:**
- `type` (optional): 'INCOME' | 'EXPENSE' | 'REFUND' | 'ADJUSTMENT'
- `category` (optional): Transaction category
- `dateFrom` (optional): Start date filter
- `dateTo` (optional): End date filter
- `bookingId` (optional): Filter by related booking
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```typescript
interface TransactionsResponse {
  success: true
  data: {
    id: string
    type: 'INCOME' | 'EXPENSE' | 'REFUND' | 'ADJUSTMENT'
    category: string
    amount: number
    description: string
    paymentMethod: string
    referenceNumber?: string
    transactionDate: string
    booking?: {
      id: string
      guestName: string
      unitName: string
    }
  }[]
  metadata: {
    page: number
    limit: number
    total: number
    totalIncome: number
    totalExpense: number
    netAmount: number
  }
}
```

### Record Transaction
```http
POST /api/v1/transactions
```

**Request Body:**
```typescript
interface CreateTransactionRequest {
  type: 'INCOME' | 'EXPENSE' | 'REFUND' | 'ADJUSTMENT'
  category: TransactionCategory
  amount: number
  description: string
  paymentMethod: PaymentMethod
  referenceNumber?: string
  transactionDate?: string // ISO date, defaults to now
  bookingId?: string // For accommodation income
}
```

### Get Transaction Summary
```http
GET /api/v1/transactions/summary
```

**Query Parameters:**
- `period` (optional): 'daily' | 'weekly' | 'monthly' | 'yearly'
- `fiscalYear` (optional): Specific fiscal year

**Response:**
```typescript
interface TransactionSummaryResponse {
  success: true
  data: {
    period: string
    totalIncome: number
    totalExpense: number
    netIncome: number
    incomeByCategory: Record<string, number>
    expenseByCategory: Record<string, number>
    dailyBreakdown?: {
      date: string
      income: number
      expense: number
    }[]
  }
}
```

## 📊 Reports API

### Financial Reports
```http
GET /api/v1/reports/financial
```

**Query Parameters:**
- `period` (required): 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly'
- `startDate` (optional): Start date for custom period
- `endDate` (optional): End date for custom period
- `fiscalYear` (optional): Specific fiscal year

**Response:**
```typescript
interface FinancialReportResponse {
  success: true
  data: {
    period: string
    summary: {
      totalRevenue: number
      totalExpenses: number
      netIncome: number
      profitMargin: number
    }
    revenueStreams: {
      accommodation: number
      store: number
      events: number
      other: number
    }
    expenseCategories: Record<string, number>
    trends: {
      revenueGrowth: number
      expenseGrowth: number
      profitabilityTrend: 'improving' | 'declining' | 'stable'
    }
  }
}
```

### Occupancy Reports
```http
GET /api/v1/reports/occupancy
```

**Query Parameters:**
- `period` (required): 'daily' | 'weekly' | 'monthly'
- `unitType` (optional): Filter by unit type

**Response:**
```typescript
interface OccupancyReportResponse {
  success: true
  data: {
    period: string
    overallOccupancy: number
    occupancyByUnitType: Record<string, {
      occupancyRate: number
      totalUnits: number
      occupiedUnits: number
      revenue: number
    }>
    dailyBreakdown: {
      date: string
      occupancyRate: number
      totalBookings: number
      revenue: number
    }[]
  }
}
```

## ❌ Error Codes

### Common Error Codes
```typescript
enum APIErrorCodes {
  // General
  INVALID_INPUT = 'INVALID_INPUT'
  UNAUTHORIZED = 'UNAUTHORIZED'
  FORBIDDEN = 'FORBIDDEN'
  NOT_FOUND = 'NOT_FOUND'
  INTERNAL_ERROR = 'INTERNAL_ERROR'
  
  // Unit Management
  UNIT_NOT_AVAILABLE = 'UNIT_NOT_AVAILABLE'
  UNIT_ALREADY_OCCUPIED = 'UNIT_ALREADY_OCCUPIED'
  INVALID_UNIT_TYPE = 'INVALID_UNIT_TYPE'
  
  // Booking
  BOOKING_CONFLICT = 'BOOKING_CONFLICT'
  INVALID_DATES = 'INVALID_DATES'
  EXCEEDS_CAPACITY = 'EXCEEDS_CAPACITY'
  BOOKING_NOT_FOUND = 'BOOKING_NOT_FOUND'
  CANNOT_MODIFY_COMPLETED_BOOKING = 'CANNOT_MODIFY_COMPLETED_BOOKING'
  
  // Financial
  INSUFFICIENT_PAYMENT = 'INSUFFICIENT_PAYMENT'
  INVALID_TRANSACTION_TYPE = 'INVALID_TRANSACTION_TYPE'
  FISCAL_PERIOD_CLOSED = 'FISCAL_PERIOD_CLOSED'
  
  // Rate Calculation
  NO_APPLICABLE_RATE = 'NO_APPLICABLE_RATE'
  INVALID_RATE_PERIOD = 'INVALID_RATE_PERIOD'
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (booking conflicts, etc.)
- `422` - Unprocessable Entity (business logic errors)
- `500` - Internal Server Error

## 🔄 API Versioning

Current version: `v1`

Future versions will maintain backward compatibility:
- `v1` - Current stable API
- `v2` - Enhanced features (planned)

## 📝 Request/Response Examples

### Example: Create a Booking
```bash
curl -X POST http://localhost:3000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "guestName": "Juan Dela Cruz",
    "guestPhone": "+639123456789",
    "guestEmail": "juan@email.com",
    "guestCount": 2,
    "checkIn": "2025-03-15T14:00:00Z",
    "checkOut": "2025-03-17T12:00:00Z",
    "unitId": "unit-room-001",
    "rateId": "rate-deluxe-weekend",
    "notes": "Anniversary celebration"
  }'
```

### Example: Calculate Rate
```bash
curl -X POST http://localhost:3000/api/v1/rates/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "unitTypeId": "ut-deluxe-room",
    "checkIn": "2025-03-15T14:00:00Z",
    "checkOut": "2025-03-17T12:00:00Z",
    "guestCount": 2
  }'
```

---

This API documentation covers all planned endpoints for the San Pedro Beach Resort booking system. Implementation follows RESTful principles with comprehensive error handling and business logic validation.
