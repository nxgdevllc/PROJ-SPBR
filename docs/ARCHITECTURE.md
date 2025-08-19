# San Pedro Beach Resort - System Architecture

## 🏗️ Overall Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    San Pedro Beach Resort System                │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 15 + TypeScript + Tailwind)                 │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   Dashboard     │ │   Bookings      │ │   Financial     │   │
│  │   Overview      │ │   Management    │ │   Management    │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│  API Layer (Next.js App Router API Routes)                     │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   /api/units    │ │   /api/bookings │ │   /api/finance  │   │
│  │   /api/rates    │ │   /api/guests   │ │   /api/reports  │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│  Business Logic Layer (Prisma + TypeScript)                    │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   Rate Engine   │ │   Booking Logic │ │   Financial     │   │
│  │   Calculator    │ │   Validation    │ │   Calculator    │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│  Database Layer (PostgreSQL + Prisma ORM)                      │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐   │
│  │   Resort Data   │ │   Bookings &    │ │   Financial     │   │
│  │   Units & Rates │ │   Guests        │ │   Transactions  │   │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 📦 Monorepo Structure

### Workspace Organization
```
PROJ-SPBR/
├── apps/
│   └── booking-system/          # Main Next.js application
│       ├── src/
│       │   ├── app/            # Next.js App Router
│       │   │   ├── api/        # API routes
│       │   │   ├── dashboard/  # Dashboard pages
│       │   │   ├── bookings/   # Booking management
│       │   │   └── finance/    # Financial management
│       │   ├── components/     # Page-specific components
│       │   └── lib/           # Utilities and helpers
│       └── public/            # Static assets
├── packages/
│   ├── database/              # Prisma schema & client
│   │   ├── prisma/
│   │   │   ├── schema.prisma  # Database schema
│   │   │   └── seed.ts        # Seed data
│   │   └── src/
│   │       └── index.ts       # Prisma client export
│   └── ui/                    # Shared UI components
│       └── src/
│           ├── components/    # Reusable components
│           └── lib/          # UI utilities
└── docs/                     # Documentation
```

## 🗄️ Database Architecture

### Core Entity Relationships
```mermaid
erDiagram
    Resort ||--o{ UnitType : has
    Resort ||--o{ Unit : contains
    Resort ||--o{ Booking : manages
    Resort ||--o{ Transaction : tracks
    Resort ||--o{ Rate : defines
    
    UnitType ||--o{ Unit : categorizes
    UnitType ||--o{ Rate : applies_to
    
    Unit ||--o{ Booking : books
    Rate ||--o{ Booking : uses
    
    Booking ||--o{ Transaction : generates
    
    Resort {
        string id PK
        string name
        int fiscalYearStart
        string currency
        string timezone
    }
    
    UnitType {
        string id PK
        string name
        enum category
        int capacity
        decimal baseRate
    }
    
    Unit {
        string id PK
        string name
        string number
        enum status
    }
    
    Booking {
        string id PK
        datetime checkIn
        datetime checkOut
        enum status
        decimal totalAmount
    }
    
    Transaction {
        string id PK
        enum type
        enum category
        decimal amount
        datetime transactionDate
    }
```

### Business Rules Implementation

**Rate Calculation Engine**:
- Base rates defined per unit type
- Time-based multipliers (day: 0.7x, night: 0.8x, full: 1.0x)
- Day-of-week premiums (weekend: 1.2x)
- Seasonal rate overrides
- Dynamic calculation based on check-in/check-out times

**Booking Validation**:
- Unit availability checking
- Rate period validation
- Guest capacity limits
- Payment status tracking

**Financial Integrity**:
- Transaction categorization
- Fiscal year period enforcement (March-February)
- Currency consistency (PHP)
- Audit trail maintenance

## 🎯 API Design Patterns

### RESTful Endpoint Structure
```
/api/v1/
├── units/
│   ├── GET /           # List all units
│   ├── GET /:id        # Get unit details
│   ├── POST /          # Create unit
│   ├── PUT /:id        # Update unit
│   └── GET /:id/availability  # Check availability
├── bookings/
│   ├── GET /           # List bookings
│   ├── POST /          # Create booking
│   ├── GET /:id        # Get booking
│   ├── PUT /:id        # Update booking
│   └── POST /:id/checkin  # Check-in process
├── rates/
│   ├── GET /           # List rates
│   ├── POST /calculate # Calculate rate for dates
│   └── GET /unit/:id   # Get rates for unit type
└── transactions/
    ├── GET /           # List transactions
    ├── POST /          # Record transaction
    └── GET /reports    # Financial reports
```

### Response Patterns
```typescript
// Standard API Response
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
  }
}

// Business Logic Response
interface BusinessResult<T> {
  isValid: boolean
  data?: T
  errors: string[]
  warnings: string[]
}
```

## 🎨 Frontend Architecture

### Component Hierarchy
```
App Layout
├── Header (Resort branding, navigation)
├── Sidebar (Navigation menu)
└── Main Content
    ├── Dashboard
    │   ├── MetricsCards (Revenue, Occupancy, etc.)
    │   ├── UnitsOverview
    │   ├── RecentTransactions
    │   └── QuickActions
    ├── Bookings
    │   ├── BookingCalendar
    │   ├── BookingForm
    │   ├── BookingList
    │   └── GuestManagement
    └── Finance
        ├── TransactionForm
        ├── TransactionList
        ├── Reports
        └── FiscalYearSummary
```

### State Management Strategy
- **Server State**: React Query for API data
- **Client State**: React useState for UI state
- **Form State**: React Hook Form with Zod validation
- **Global State**: React Context for user preferences

### Component Design Patterns
```typescript
// Shared UI Components (@spbr/ui)
export interface ComponentProps {
  className?: string
  children?: React.ReactNode
}

// Business Components (booking-system)
export interface BusinessComponentProps extends ComponentProps {
  data: PrismaModel
  onAction: (action: BusinessAction) => void
}

// Page Components
export interface PageProps {
  params: { [key: string]: string }
  searchParams: { [key: string]: string | string[] | undefined }
}
```

## 🔐 Security Architecture

### Authentication & Authorization
```typescript
// User Roles (Future Implementation)
enum UserRole {
  ADMIN    = "ADMIN"     // Full system access
  MANAGER  = "MANAGER"   // Booking & financial management
  STAFF    = "STAFF"     // Basic operations
  READONLY = "READONLY"  // View-only access
}

// Permission Matrix
interface Permissions {
  bookings: {
    create: UserRole[]
    read: UserRole[]
    update: UserRole[]
    delete: UserRole[]
  }
  financial: {
    create: UserRole[]
    read: UserRole[]
    reports: UserRole[]
  }
  units: {
    manage: UserRole[]
    rates: UserRole[]
  }
}
```

### Data Protection
- Input validation at API and database levels
- Prisma type safety for database operations
- Environment variable protection for sensitive data
- HTTPS enforcement for production

## ⚡ Performance Architecture

### Optimization Strategies
```typescript
// Database Optimization
interface QueryOptimization {
  // Use Prisma relations efficiently
  include: { unitType: true, rate: true }
  // Pagination for large datasets
  pagination: { skip: number, take: number }
  // Filtering at database level
  where: FilterConditions
}

// Frontend Optimization
interface FrontendOptimization {
  // Server components by default
  serverComponents: boolean
  // Client components only when needed
  clientComponents: 'use client'
  // Image optimization
  nextImageOptimization: true
  // Code splitting
  dynamicImports: boolean
}
```

### Caching Strategy
- **Database**: Prisma connection pooling
- **API**: Next.js edge caching
- **Frontend**: React Query caching
- **Static Assets**: Next.js static optimization

## 🚀 Deployment Architecture

### Vercel Deployment
```typescript
// Monorepo Configuration
interface DeploymentConfig {
  buildCommand: "cd ../.. && pnpm build --filter=@spbr/booking-system"
  installCommand: "cd ../.. && pnpm install"
  outputDirectory: ".next"
  environment: {
    DATABASE_URL: string
    NEXTAUTH_SECRET: string
    NEXTAUTH_URL: string
  }
}
```

### Environment Strategy
- **Development**: Local PostgreSQL + local env
- **Staging**: Cloud database + staging env
- **Production**: Cloud database + production env

## 📊 Monitoring & Observability

### Key Metrics to Track
```typescript
interface SystemMetrics {
  // Performance
  pageLoadTime: number
  apiResponseTime: number
  databaseQueryTime: number
  
  // Business
  dailyRevenue: number
  occupancyRate: number
  bookingConversionRate: number
  
  // System Health
  errorRate: number
  uptime: number
  databaseConnections: number
}
```

### Logging Strategy
- **Application Logs**: Structured JSON logging
- **Error Tracking**: Error boundaries and reporting
- **Performance**: Core Web Vitals tracking
- **Business Events**: Booking/financial event logging

## 🔄 Integration Points

### External System Integrations (Future)
```typescript
interface ExternalIntegrations {
  // Payment Processing
  paymentGateways: ['GCash', 'PayMaya', 'Bank Transfer']
  
  // Communication
  emailService: 'SendGrid' | 'Mailgun'
  smsService: 'Twilio' | 'Local Provider'
  
  // Analytics
  analytics: 'Google Analytics' | 'Vercel Analytics'
  
  // Backup
  backupService: 'AWS S3' | 'Google Cloud Storage'
}
```

## 🎯 Scalability Considerations

### Horizontal Scaling Strategy
- **Database**: Read replicas for reporting
- **API**: Serverless scaling via Vercel
- **Frontend**: CDN distribution
- **Storage**: Cloud storage for documents/images

### Vertical Scaling Strategy
- **Database**: Connection pooling optimization
- **Memory**: Efficient Prisma query patterns
- **CPU**: Server-side rendering optimization
- **Network**: Compression and caching

---

This architecture supports the San Pedro Beach Resort's current needs while providing a foundation for future growth and feature expansion.
