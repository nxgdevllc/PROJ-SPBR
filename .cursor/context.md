# Cursor AI Context for San Pedro Beach Resort

## 🎯 Quick Project Summary
**San Pedro Beach Resort Financial Booking System** - A comprehensive monorepo solution managing 43 accommodation units in Opol, Misamis Oriental, Philippines with flexible pricing, financial tracking, and booking management.

## 🏖️ Business Context at a Glance
- **43 Units**: 15 standard rooms, 10 deluxe rooms, 10 cottages, 5 family rooms, 2 dorms, 1 function hall
- **Flexible Pricing**: 24hr/day/night rates with weekend/seasonal premiums
- **Revenue Streams**: Accommodation, store sales, events, tours
- **Fiscal Year**: March 2025 - February 2026
- **Currency**: Philippine Peso (₱ PHP)

## 🚀 Current Development Status
**Phase 2: Database Integration & Core Functionality**
- ✅ Phase 1 Complete (Foundation, schemas, UI framework)
- 🔄 Database deployment and environment setup
- 🔄 Real data integration with dashboard
- 📋 Next: Booking creation interface, transaction recording

## 🏗️ Tech Stack Quick Reference
```
Monorepo (pnpm workspaces)
├── apps/booking-system/    # Next.js 15 + TypeScript + Tailwind
├── packages/database/      # Prisma + PostgreSQL
└── packages/ui/           # Shared components (shadcn-style)
```

## 🤖 AI Assistant Quick Commands
- `@PROJECT_STATE` - Current sprint and progress
- `@CONTEXT` - Full business and technical context
- `@ARCHITECTURE` - System architecture and patterns
- `@API` - API documentation and endpoints
- `@WORKFLOW` - Development processes

## 📋 Key Development Patterns
- **Imports**: Use `@spbr/database` and `@spbr/ui` workspace packages
- **Components**: Server components by default, `'use client'` when needed
- **Database**: Always use Prisma client from `@spbr/database`
- **Validation**: TypeScript strict + Zod for forms
- **Currency**: Decimal type with 2 decimal places for all amounts

## ⚠️ Important Business Rules
- **Rates**: Support 24hr (1.0x), day (0.7x), night (0.8x), weekend (1.2x)
- **Units**: 43 total units with specific capacities and base rates
- **Fiscal**: March-February fiscal year (March 2025 start)
- **Timezone**: Asia/Manila timezone for all dates
- **Validation**: Guest count cannot exceed unit capacity

## 🎨 UI/UX Guidelines
- **Mobile-First**: Resort staff will use on mobile devices
- **Performance**: Optimize for slower Philippine internet connections
- **Consistency**: Use established @spbr/ui components
- **Accessibility**: WCAG 2.1 AA compliance
- **Currency Display**: Always show ₱ symbol with Philippine peso amounts

## 🚫 What NOT to Do
- Don't create new UI components without checking @spbr/ui first
- Don't modify core database schema without understanding business impact
- Don't ignore existing monorepo patterns
- Don't use external libraries when workspace packages provide functionality
- Don't hardcode rates or business logic - use database-driven configuration

## 📂 File Structure Quick Navigation
```
Key Files for AI Reference:
├── PROJECT_STATE.md           # Current status and priorities
├── .cursorrules              # Coding standards and guidelines
├── docs/CONTEXT.md           # Comprehensive project context
├── docs/ARCHITECTURE.md      # System architecture details
├── docs/API.md              # API endpoints and examples
├── docs/WORKFLOW.md         # Development processes
├── packages/database/prisma/schema.prisma  # Database models
├── packages/ui/src/components/  # Shared UI components
└── apps/booking-system/src/     # Main application code
```

## 🔧 Development Commands
```bash
pnpm dev          # Start development server
pnpm build        # Build all packages
pnpm db:push      # Push schema to database
pnpm db:seed      # Seed with sample data
pnpm db:studio    # Open Prisma Studio
```

---
*This context file provides quick reference for AI assistants working on the San Pedro Beach Resort project. For detailed information, reference the full documentation files.*
