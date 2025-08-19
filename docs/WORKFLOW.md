# San Pedro Beach Resort - Development Workflow

## 🎯 Development Phases

### Current Status: Phase 2 - Database Integration & Core Functionality

```mermaid
graph LR
    A[Phase 1: Foundation ✅] --> B[Phase 2: Core Features 🔄]
    B --> C[Phase 3: Advanced Features 📅]
    C --> D[Phase 4: Optimization 📱]
    D --> E[Phase 5: Analytics & Growth 📈]
```

## 🔄 Daily Development Workflow

### Morning Setup (5 minutes)
1. **Context Check**
   ```bash
   # Check current project state
   cat PROJECT_STATE.md
   
   # Review latest changes
   git log --oneline -5
   
   # Start development server
   pnpm dev
   ```

2. **AI Assistant Context**
   - Ask AI: "What was I working on last? Check @PROJECT_STATE"
   - Review current sprint priorities
   - Identify blocked tasks or dependencies

### Development Session

#### Starting a New Feature
1. **Create Feature Branch**
   ```bash
   git checkout -b feature/booking-creation-form
   ```

2. **Update PROJECT_STATE.md**
   ```markdown
   ## 🚧 Currently Working On - Phase 2
   - [x] Database deployment and environment setup
   - [ ] Real data integration with dashboard
   - [x] Booking creation interface ← CURRENT
   ```

3. **Reference Documentation**
   - Check `@CONTEXT` for business rules
   - Review `@ARCHITECTURE` for patterns
   - Consult `@API` for endpoint design

#### Development Process
1. **Write Tests First** (if applicable)
   ```typescript
   // __tests__/booking-creation.test.ts
   describe('Booking Creation', () => {
     it('should validate guest information', () => {
       // Test implementation
     })
   })
   ```

2. **Implement Feature**
   - Follow established patterns from `@ARCHITECTURE`
   - Use shared components from `@spbr/ui`
   - Implement database operations with `@spbr/database`

3. **AI-Assisted Development**
   ```markdown
   # Good AI prompts:
   "Based on @CONTEXT, implement a booking creation form following the patterns in @ARCHITECTURE"
   
   "Check @API and create the booking endpoint that validates against business rules in @CONTEXT"
   
   "Review this code against @ARCHITECTURE patterns and suggest improvements"
   ```

#### Code Review Process
1. **Self Review**
   - Check against `.cursorrules` standards
   - Verify TypeScript strict mode compliance
   - Ensure error handling is implemented

2. **AI Review**
   ```markdown
   "Review this code against @ARCHITECTURE patterns and @CONTEXT business rules"
   
   "Check if this implementation follows the established patterns in the codebase"
   ```

3. **Final Validation**
   - Run tests: `pnpm test`
   - Check types: `pnpm build`
   - Lint code: `pnpm lint`

### End of Day (10 minutes)
1. **Update Documentation**
   ```bash
   # Ask AI to update project state
   "Update @PROJECT_STATE with today's progress on [feature name]"
   ```

2. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: implement booking creation form with guest validation

   - Add BookingForm component with guest info validation
   - Implement rate calculation integration
   - Add unit availability checking
   - Update dashboard quick actions

   Follows patterns established in @ARCHITECTURE
   Business rules from @CONTEXT implemented"
   ```

3. **Push and Document**
   ```bash
   git push origin feature/booking-creation-form
   
   # Update PROJECT_STATE.md with completion status
   ```

## 🏗️ Feature Development Patterns

### 1. Database Schema Changes
```bash
# Process for schema modifications
1. Review @CONTEXT for business requirements
2. Modify packages/database/prisma/schema.prisma
3. Test migration: pnpm db:push
4. Update seed data if needed: packages/database/prisma/seed.ts
5. Generate client: pnpm db:generate
6. Update @API documentation
```

### 2. API Endpoint Creation
```typescript
// Follow this pattern for new endpoints
// apps/booking-system/src/app/api/v1/[resource]/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@spbr/database'

export async function GET(request: NextRequest) {
  try {
    // 1. Validate input
    // 2. Check business rules
    // 3. Execute database operation
    // 4. Return standardized response
  } catch (error) {
    // Standardized error handling
  }
}
```

### 3. UI Component Creation
```typescript
// Follow this pattern for new components
// apps/booking-system/src/components/[feature]/[ComponentName].tsx

import { Card, Button } from '@spbr/ui'

interface Props {
  // TypeScript interface for props
}

export function ComponentName({ ...props }: Props) {
  // 1. Server component by default
  // 2. Use @spbr/ui components
  // 3. Follow Tailwind patterns
  // 4. Implement error boundaries
}
```

## 🧪 Testing Strategy

### Unit Tests
```typescript
// For business logic and utilities
describe('Rate Calculator', () => {
  it('should calculate weekend premium correctly', () => {
    // Test implementation
  })
})
```

### Integration Tests
```typescript
// For API endpoints
describe('POST /api/v1/bookings', () => {
  it('should create booking with valid data', async () => {
    // Test implementation
  })
})
```

### E2E Tests (Future)
```typescript
// For complete user workflows
test('complete booking process', async ({ page }) => {
  // Playwright test implementation
})
```

## 📦 Deployment Workflow

### Development Deployment
```bash
# Automatic on feature branch push
git push origin feature/branch-name
# Triggers Vercel preview deployment
```

### Staging Deployment
```bash
# Merge to staging branch
git checkout staging
git merge feature/branch-name
git push origin staging
# Triggers staging environment deployment
```

### Production Deployment
```bash
# Merge to main branch
git checkout main
git merge staging
git push origin main
# Triggers production deployment
```

## 🔧 Environment Management

### Local Development
```bash
# Setup local environment
cp packages/database/env.example packages/database/.env
# Configure DATABASE_URL
pnpm db:push
pnpm db:seed
pnpm dev
```

### Environment Variables
```bash
# Required for all environments
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=...

# Production additional
VERCEL_URL=...
ANALYTICS_ID=...
```

## 📋 Task Management

### Sprint Planning
1. **Review PROJECT_STATE.md**
   - Check completed Phase 1 items
   - Identify Phase 2 priorities
   - Estimate effort for remaining tasks

2. **Break Down Features**
   ```markdown
   ## Feature: Booking Management
   - [ ] Database models (2 hours)
   - [ ] API endpoints (4 hours)
   - [ ] UI components (6 hours)
   - [ ] Form validation (2 hours)
   - [ ] Testing (3 hours)
   Total: 17 hours (2-3 days)
   ```

3. **Dependency Mapping**
   - Database schema → API endpoints → UI components
   - Rate calculation → Booking creation → Payment processing

### Progress Tracking
```markdown
# Update PROJECT_STATE.md format:
## 🚧 Currently Working On - Phase 2
- [x] Database deployment and environment setup
- [x] Real data integration with dashboard  
- [ ] Booking creation interface
  - [x] Form UI components
  - [x] Validation logic
  - [ ] API integration ← CURRENT
  - [ ] Error handling
- [ ] Income/expense recording forms
```

## 🤝 Collaboration Workflow

### Code Reviews
1. **Create Pull Request**
   - Reference issue number
   - Include screenshots for UI changes
   - Update documentation if needed

2. **Review Checklist**
   - [ ] Follows `.cursorrules` standards
   - [ ] TypeScript strict mode compliance
   - [ ] Error handling implemented
   - [ ] Business rules validated
   - [ ] Tests included (if applicable)
   - [ ] Documentation updated

### Knowledge Sharing
1. **Document Patterns**
   - Update `@ARCHITECTURE` with new patterns
   - Add examples to `@API` documentation
   - Update `@CONTEXT` with business rule changes

2. **AI Context Maintenance**
   - Regular review of context files
   - Update with new learnings
   - Remove outdated information

## 🐛 Debugging Workflow

### Local Debugging
```bash
# Database issues
pnpm db:studio  # Open Prisma Studio
pnpm db:reset   # Reset database if needed

# Build issues
pnpm clean      # Clean all build artifacts
pnpm build      # Full rebuild

# Development server issues
rm -rf .next node_modules
pnpm install
pnpm dev
```

### Production Debugging
1. **Check Vercel Logs**
   - Function logs in Vercel dashboard
   - Error tracking and monitoring

2. **Database Monitoring**
   - Connection pool status
   - Query performance
   - Data integrity checks

## 📈 Performance Monitoring

### Key Metrics to Track
```typescript
interface PerformanceMetrics {
  // Frontend
  pageLoadTime: number        // < 3 seconds
  firstContentfulPaint: number // < 1.5 seconds
  
  // API
  responseTime: number        // < 200ms average
  errorRate: number          // < 1%
  
  // Database
  queryTime: number          // < 100ms average
  connectionCount: number    // Monitor pool usage
}
```

### Optimization Process
1. **Identify Bottlenecks**
   - Use Vercel Analytics
   - Monitor database query performance
   - Check Core Web Vitals

2. **Optimize Based on Data**
   - Database query optimization
   - Component code splitting
   - Image optimization
   - Caching strategies

---

This workflow ensures consistent, high-quality development while maintaining the San Pedro Beach Resort's business requirements and technical standards.
