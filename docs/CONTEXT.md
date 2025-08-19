# Project Context for AI Agents

## 📖 What This Project Does

**San Pedro Beach Resort Financial Booking System** - A comprehensive monorepo solution for managing a small resort's operations in Opol, Misamis Oriental, Philippines.

### Core Functionality
- **Booking Management**: Handle reservations for 43 accommodation units
- **Financial Tracking**: Record income and expenses with detailed categorization
- **Rate Management**: Flexible pricing system (24hr, day, night, seasonal rates)
- **Unit Management**: Track availability and status of diverse accommodation types
- **Fiscal Reporting**: March-based fiscal year with comprehensive reporting

### Business Context
- **Resort Size**: 43 units (rooms, cottages, halls, dorms, family rooms)
- **Revenue Streams**: Accommodation, convenience store, events, additional services
- **Rate Flexibility**: Day rates, night rates, 24hr rates, weekend premiums
- **Fiscal Year**: March 2025 - February 2026
- **Location**: Opol, Misamis Oriental, Philippines

## 🏗️ Tech Stack

### Architecture: Monorepo with pnpm Workspaces
```
PROJ-SPBR/
├── apps/booking-system/     # Main Next.js application
├── packages/database/       # Prisma schema & database utilities  
└── packages/ui/            # Shared UI component library
```

### Technologies
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS + Lucide icons
- **Backend**: Next.js API routes + Prisma ORM
- **Database**: PostgreSQL (Supabase, Railway, or Neon recommended)
- **UI Components**: Custom @spbr/ui package (shadcn-style)
- **Deployment**: Vercel with monorepo configuration
- **Package Management**: pnpm workspaces

### Database Schema Highlights
- **Resort**: Configuration and settings
- **UnitType & Unit**: Flexible accommodation management
- **Rate**: Multi-tier pricing system
- **Booking**: Reservation and guest management
- **Transaction**: Comprehensive financial tracking
- **FiscalYear**: March-based financial periods

## 🎯 Development Patterns

### Code Organization
- **Workspace Dependencies**: Use `"@spbr/database": "workspace:*"` pattern
- **Component Library**: Import from `@spbr/ui` for consistency
- **Database Operations**: Always use Prisma client from `@spbr/database`
- **TypeScript**: Strict mode enabled, comprehensive typing

### Next.js Conventions
- **App Router**: Use app/ directory structure
- **Server Components**: Default to server components, use 'use client' sparingly
- **API Routes**: Place in app/api/ for backend functionality
- **Metadata**: Proper SEO and meta tag management

### Database Patterns
- **Prisma Relations**: Leverage comprehensive relationship modeling
- **Transactions**: Use Prisma transactions for financial operations
- **Enums**: Utilize TypeScript enums for status and category fields
- **Validation**: Client and server-side validation with TypeScript types

### UI/UX Patterns
- **Responsive Design**: Mobile-first approach with Tailwind
- **Component Reuse**: Leverage @spbr/ui components
- **Loading States**: Implement proper loading and error states
- **Form Handling**: Use React Hook Form with Zod validation
- **Accessibility**: WCAG 2.1 AA compliance

### Financial System Patterns
- **Currency**: All amounts as Decimal with 2 decimal places
- **Fiscal Year**: March-based periods (March 1 - February 28/29)
- **Transaction Categorization**: Strict income/expense categorization
- **Rate Calculation**: Time-based and seasonal rate logic
- **Audit Trail**: Comprehensive logging of all financial operations

## 🏖️ Business Domain Knowledge

### Unit Types & Capacities
- **Standard Rooms**: 15 units, 2 guests, ₱1,500 base rate
- **Deluxe Rooms**: 10 units, 3 guests, ₱2,500 base rate  
- **Beach Cottages**: 10 units, 4 guests, ₱2,000 base rate
- **Family Rooms**: 5 units, 6 guests, ₱3,500 base rate
- **Backpacker Dorms**: 2 units, 8 guests, ₱500 base rate
- **Function Hall**: 1 unit, 100 guests, ₱8,000 base rate

### Rate Structure Logic
- **Full Day (24hr)**: Base rate
- **Day Rate**: 70% of base (6 AM - 6 PM)
- **Night Rate**: 80% of base (6 PM - 6 AM)
- **Weekend Premium**: 20% markup (Friday-Sunday)
- **Seasonal Rates**: Custom date ranges with specific pricing

### Financial Categories
**Income**: Accommodation, Store Sales, Food & Beverage, Events, Tours, Parking
**Expenses**: Utilities, Supplies, Maintenance, Salaries, Marketing, Insurance, Taxes

### Payment Methods
Cash, GCash, Bank Transfer, Credit/Debit Cards, Online Payments, Checks

## 🤖 AI Guidelines

### Context Awareness
- **Always check PROJECT_STATE.md** for current sprint and completed work
- **Reference existing schema** in packages/database/prisma/schema.prisma
- **Use established components** from packages/ui/src/components/
- **Follow monorepo patterns** for imports and dependencies

### Development Approach
- **Phase-based Development**: Currently in Phase 2 (Database Integration)
- **Incremental Building**: Build on existing foundation, don't recreate
- **Business-First**: Understand resort operations before technical implementation
- **Scalability Focus**: Design for future expansion and modifications

### Code Quality Standards
- **TypeScript First**: Comprehensive typing, no any types
- **Error Handling**: Graceful error handling and user feedback
- **Performance**: Optimize for mobile and slow connections
- **Security**: Proper data validation and access controls
- **Testing**: Write tests for critical business logic

### Communication Patterns
- **Clear Commits**: Descriptive commit messages with business context
- **Documentation**: Update PROJECT_STATE.md with significant changes
- **Progress Tracking**: Use todo lists for complex multi-step features
- **Business Alignment**: Ensure features match resort operational needs

### Resort-Specific Considerations
- **Philippine Context**: Currency (₱ PHP), timezone (Asia/Manila), local practices
- **Seasonal Patterns**: Beach resort with peak/low seasons
- **Multiple Revenue Streams**: Not just accommodation - store, events, services
- **Operational Flexibility**: Staff with varying technical skills
- **Growth Planning**: System must support expansion and feature additions
