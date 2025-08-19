# San Pedro Beach Resort - Financial Booking System

A comprehensive financial booking and management system for San Pedro Beach Resort in Opol, Misamis Oriental, Philippines.

## 🏖️ About San Pedro Beach Resort

San Pedro Beach Resort is a small resort featuring 30-40 accommodation units including:
- Standard and Deluxe Rooms
- Beach Cottages 
- Family Rooms
- Dormitories
- Function Halls
- Small convenience store

The resort operates with flexible pricing:
- 24-hour rates
- Day rates (6 AM - 6 PM)
- Night rates (6 PM - 6 AM)
- Combined day/night packages

## 🚀 Project Overview

This monorepo contains a complete financial management system built with modern technologies:

### Tech Stack
- **Frontend**: Next.js 15 with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **UI Components**: Custom design system with Tailwind CSS
- **Deployment**: Vercel
- **Package Management**: pnpm workspaces

### Fiscal Year
The system operates on a fiscal year starting **March 2025**, aligned with the resort's business cycle.

## 📁 Project Structure

```
PROJ-SPBR/
├── apps/
│   └── booking-system/          # Main Next.js application
├── packages/
│   ├── database/               # Prisma schema and database utilities
│   └── ui/                     # Shared UI components
├── package.json                # Root package.json with workspace config
└── pnpm-workspace.yaml        # pnpm workspace configuration
```

## 🏗️ Architecture

### Database Schema
The system includes comprehensive models for:
- **Resort Configuration**: Basic resort information and settings
- **Unit Management**: Unit types, categories, and individual units
- **Rate Management**: Flexible pricing with time-based and seasonal rates
- **Booking System**: Guest reservations and occupancy tracking
- **Financial Transactions**: Income and expense recording
- **Fiscal Year Management**: Financial period tracking

### Key Features
- ✅ Flexible unit type system (rooms, cottages, halls, dorms)
- ✅ Multi-rate pricing (24hr, day, night, seasonal)
- ✅ Income and expense tracking
- ✅ Booking management
- ✅ Real-time availability
- 🔄 Dashboard with key metrics
- 🔄 Financial reporting
- 🔄 User management

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm 8+
- PostgreSQL database

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd PROJ-SPBR
   pnpm install
   ```

2. **Set up database:**
   ```bash
   # Copy environment file and configure database URL
   cp packages/database/env.example packages/database/.env
   
   # Edit packages/database/.env with your PostgreSQL connection string
   # DATABASE_URL="postgresql://username:password@localhost:5432/spbr_db"
   
   # Generate Prisma client and push schema
   pnpm db:push
   
   # Seed initial data
   pnpm db:seed
   ```

3. **Start development:**
   ```bash
   pnpm dev
   ```

The application will be available at `http://localhost:3000`

### Database Commands
```bash
pnpm db:push      # Push schema changes to database
pnpm db:migrate   # Run database migrations
pnpm db:seed      # Seed initial data
pnpm db:studio    # Open Prisma Studio
```

## 🎯 Current Implementation Status

### ✅ Completed
- [x] Monorepo setup with pnpm workspaces
- [x] Prisma database schema with comprehensive models
- [x] Next.js application setup
- [x] Shared UI component library
- [x] Dashboard with mock data
- [x] Flexible unit type system
- [x] Multi-rate pricing structure
- [x] Basic project structure

### 🔄 In Progress
- [ ] Database integration with real data
- [ ] Booking creation and management
- [ ] Income/expense recording forms
- [ ] Financial reporting dashboard

### 📋 Roadmap
- [ ] User authentication and roles
- [ ] Advanced reporting and analytics
- [ ] Mobile-responsive design
- [ ] API for external integrations
- [ ] Backup and data export
- [ ] Guest management system
- [ ] Automated invoicing
- [ ] Inventory management for store

## 🏢 Business Context

### Revenue Streams
1. **Accommodation**: Primary income from various unit types
2. **Store Sales**: Convenience store selling snacks, drinks, essentials
3. **Event Bookings**: Function halls for meetings and celebrations
4. **Additional Services**: Laundry, tours, parking

### Operational Requirements
- Track daily, weekly, and monthly financial performance
- Manage different rate structures efficiently
- Monitor unit availability and occupancy
- Record all income and expenses accurately
- Generate reports for fiscal year analysis
- Handle seasonal pricing variations
- Support future expansion and modifications

## 🔧 Development

### Adding New Features
1. Create feature branch
2. Implement changes in appropriate workspace
3. Update tests and documentation
4. Submit pull request

### Database Changes
1. Modify `packages/database/prisma/schema.prisma`
2. Run `pnpm db:push` for development
3. Generate migration for production: `pnpm db:migrate`

### UI Components
Shared components are in `packages/ui/src/components/`
- Built with Tailwind CSS
- TypeScript support
- Modular and reusable

## 📈 Future Enhancements

### Phase 2 - Advanced Features
- Real-time booking calendar
- Guest communication system
- Automated pricing optimization
- Integration with payment gateways
- Mobile app for staff

### Phase 3 - Analytics & Growth
- Business intelligence dashboard
- Predictive analytics
- Customer relationship management
- Marketing automation
- Multi-property support

## 🤝 Contributing

This is a private project for San Pedro Beach Resort. For internal development:

1. Follow established coding standards
2. Write comprehensive tests
3. Document all changes
4. Use conventional commit messages

## 📞 Support

For technical support or business requirements, contact the development team.

---

*Built with ❤️ for San Pedro Beach Resort, Opol, Misamis Oriental, Philippines*
