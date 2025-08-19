# Cursor Coding Rules for San Pedro Beach Resort

## 🎯 Primary Objectives
1. **Business-First Development**: Always understand resort operations before implementing features
2. **Incremental Progress**: Build on existing foundation, never recreate from scratch
3. **Scalable Architecture**: Design for future growth and modifications
4. **Performance**: Optimize for mobile use and slower internet connections

## 💻 Code Quality Standards

### TypeScript Requirements
```typescript
// ✅ DO: Use strict TypeScript
interface BookingData {
  guestName: string
  checkIn: Date
  checkOut: Date
  unitId: string
  totalAmount: Decimal
}

// ❌ DON'T: Use any or loose typing
const bookingData: any = { /* ... */ }
```

### Component Patterns
```typescript
// ✅ DO: Server components by default
export function BookingList({ bookings }: { bookings: Booking[] }) {
  return <div>...</div>
}

// ✅ DO: Client components only when needed
'use client'
export function BookingForm() {
  const [state, setState] = useState()
  return <form>...</form>
}

// ❌ DON'T: Unnecessary client components
'use client'
export function StaticBookingCard() {
  return <div>Static content</div>
}
```

### Database Operations
```typescript
// ✅ DO: Use Prisma client from workspace
import { prisma } from '@spbr/database'

// ✅ DO: Use transactions for financial operations
await prisma.$transaction(async (tx) => {
  await tx.booking.create({ data: bookingData })
  await tx.transaction.create({ data: transactionData })
})

// ❌ DON'T: Direct database queries
// import { Pool } from 'pg'
```

### Error Handling
```typescript
// ✅ DO: Comprehensive error handling
try {
  const booking = await createBooking(data)
  return { success: true, data: booking }
} catch (error) {
  if (error instanceof PrismaClientKnownRequestError) {
    return { success: false, error: 'Booking conflict detected' }
  }
  throw error // Re-throw unexpected errors
}

// ❌ DON'T: Silent failures or generic error messages
try {
  await createBooking(data)
} catch {
  return null // Lost error information
}
```

## 🏖️ Resort-Specific Rules

### Currency Handling
```typescript
// ✅ DO: Use Decimal for all currency amounts
import { Decimal } from '@prisma/client/runtime/library'

const rate = new Decimal('1500.00')
const total = rate.mul(nights)

// ✅ DO: Always display with peso symbol
const formatCurrency = (amount: Decimal) => `₱${amount.toFixed(2)}`

// ❌ DON'T: Use number for currency
const rate = 1500 // Risk of floating point errors
```

### Date and Time
```typescript
// ✅ DO: Consider Asia/Manila timezone
import { zonedTimeToUtc, utcToZonedTime } from 'date-fns-tz'

const manilaTime = utcToZonedTime(new Date(), 'Asia/Manila')

// ✅ DO: Fiscal year awareness (March start)
const getFiscalYear = (date: Date) => {
  const year = date.getFullYear()
  return date.getMonth() < 2 ? year - 1 : year // March = month 2
}

// ❌ DON'T: Ignore timezone or fiscal year
const today = new Date() // May not match resort timezone
```

### Business Logic Validation
```typescript
// ✅ DO: Validate against business rules
const validateBooking = (booking: BookingData) => {
  const errors: string[] = []
  
  if (booking.guestCount > booking.unit.capacity) {
    errors.push('Guest count exceeds unit capacity')
  }
  
  if (booking.checkIn >= booking.checkOut) {
    errors.push('Check-out must be after check-in')
  }
  
  return { isValid: errors.length === 0, errors }
}

// ❌ DON'T: Skip business rule validation
// Just accept any data without validation
```

## 🎨 UI/UX Standards

### Component Usage
```typescript
// ✅ DO: Use shared UI components
import { Card, Button } from '@spbr/ui'

export function BookingCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Booking Details</CardTitle>
      </CardHeader>
    </Card>
  )
}

// ❌ DON'T: Create custom components when shared ones exist
export function CustomCard() {
  return <div className="border rounded-lg shadow">...</div>
}
```

### Responsive Design
```typescript
// ✅ DO: Mobile-first responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// ✅ DO: Touch-friendly interfaces
<Button size="lg" className="min-h-12 min-w-12">

// ❌ DON'T: Desktop-only layouts
<div className="grid grid-cols-4"> // No mobile consideration
```

### Loading and Error States
```typescript
// ✅ DO: Implement proper loading states
export function BookingList() {
  const { data: bookings, isLoading, error } = useBookings()
  
  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error} />
  if (!bookings?.length) return <EmptyState />
  
  return <BookingGrid bookings={bookings} />
}

// ❌ DON'T: Leave users without feedback
export function BookingList() {
  const { data } = useBookings()
  return <div>{data?.map(...)}</div> // No loading/error handling
}
```

## 📁 File Organization Rules

### Import Patterns
```typescript
// ✅ DO: Use workspace imports
import { prisma, Booking } from '@spbr/database'
import { Card, Button } from '@spbr/ui'

// ✅ DO: Organize imports
// 1. React/Next.js
// 2. Third-party libraries
// 3. Workspace packages
// 4. Relative imports

// ❌ DON'T: Relative imports for workspace packages
import { Card } from '../../packages/ui/src/components/card'
```

### Naming Conventions
```typescript
// ✅ DO: Descriptive names
interface BookingFormData {
  guestInformation: GuestInfo
  accommodationDetails: AccommodationDetails
  paymentInformation: PaymentInfo
}

// ✅ DO: Business domain language
enum BookingStatus {
  PENDING = 'PENDING'
  CONFIRMED = 'CONFIRMED'
  CHECKED_IN = 'CHECKED_IN'
  CHECKED_OUT = 'CHECKED_OUT'
}

// ❌ DON'T: Generic or unclear names
interface Data {
  info: any
  details: any
}
```

## 🔐 Security Rules

### Input Validation
```typescript
// ✅ DO: Validate all inputs
import { z } from 'zod'

const BookingSchema = z.object({
  guestName: z.string().min(2).max(100),
  guestCount: z.number().min(1).max(20),
  checkIn: z.date(),
  checkOut: z.date(),
})

// ❌ DON'T: Trust client input
const booking = request.body // No validation
```

### Environment Variables
```typescript
// ✅ DO: Validate environment variables
const env = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
}).parse(process.env)

// ❌ DON'T: Use environment variables directly
const dbUrl = process.env.DATABASE_URL // Might be undefined
```

## 📊 Performance Rules

### Database Queries
```typescript
// ✅ DO: Include only needed relations
const bookings = await prisma.booking.findMany({
  include: {
    unit: { select: { name: true, number: true } },
    rate: { select: { name: true, amount: true } }
  }
})

// ❌ DON'T: Over-fetch data
const bookings = await prisma.booking.findMany({
  include: { unit: true, rate: true, resort: true } // Too much data
})
```

### Component Optimization
```typescript
// ✅ DO: Use React.memo for expensive components
export const BookingCard = React.memo(({ booking }: { booking: Booking }) => {
  return <Card>...</Card>
})

// ✅ DO: Lazy load heavy components
const BookingCalendar = dynamic(() => import('./BookingCalendar'), {
  loading: () => <CalendarSkeleton />
})
```

## 🚫 Absolute Don'ts

1. **Never modify schema without business understanding**
2. **Never skip error handling in financial operations**
3. **Never hardcode business rules or rates**
4. **Never ignore TypeScript errors**
5. **Never create duplicate UI components**
6. **Never bypass validation for "quick fixes"**
7. **Never commit broken code**
8. **Never ignore performance for mobile users**

## ✅ Development Checklist

Before committing code, verify:
- [ ] TypeScript strict mode passes
- [ ] All business rules validated
- [ ] Error handling implemented
- [ ] Mobile-responsive design
- [ ] Proper loading states
- [ ] Currency formatting with ₱ symbol
- [ ] Timezone considerations
- [ ] Performance optimized
- [ ] Uses workspace packages correctly
- [ ] Follows established patterns

---

*These rules ensure consistent, high-quality code that serves the San Pedro Beach Resort's business needs while maintaining technical excellence.*
