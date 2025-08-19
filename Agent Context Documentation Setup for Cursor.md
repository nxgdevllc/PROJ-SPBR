# Agent Context Documentation Setup for Cursor

## 📁 Directory Structure for AI Agents

Create these files in your project root for optimal AI assistance:

```
project-root/
├── .cursor/
│   ├── rules.md              # Cursor-specific coding rules
│   └── context.md            # Project context for AI
├── docs/
│   ├── CONTEXT.md            # Current project state
│   ├── ARCHITECTURE.md       # System architecture
│   ├── API.md               # API documentation
│   └── WORKFLOW.md          # Development workflow
├── .cursorrules             # Cursor coding standards
└── PROJECT_STATE.md         # Latest iteration info
```

## 🔧 Cursor + Notion Integration Setup

### 1. Install Cursor Extensions
```bash
# Install these in Cursor:
- Notion API
- Anthropic Claude
- GitHub Copilot (optional)
```

### 2. Configure Cursor Settings
```json
// .vscode/settings.json (works with Cursor)
{
  "anthropic.apiKey": "your-anthropic-key",
  "notion.token": "your-notion-token",
  "cursor.aiEnabled": true,
  "cursor.useNotionForContext": true,
  "editor.rulers": [80, 120],
  "files.associations": {
    "*.cursorrules": "markdown",
    "CONTEXT.md": "markdown"
  }
}
```

### 3. Connect Notion to Cursor
1. Get Notion API token from: https://www.notion.so/my-integrations
2. Add to Cursor settings
3. Grant access to your documentation databases

## 📋 Template Files for Agent Context

### `.cursorrules` (Root of project)
```markdown
# Cursor Rules for [Project Name]

## Tech Stack
- Frontend: Next.js 15 + TypeScript + Tailwind CSS
- Backend: Prisma + PostgreSQL/Supabase
- Deployment: Vercel
- Testing: Jest + Playwright

## Coding Standards
- Use TypeScript strict mode
- Follow Next.js App Router conventions
- Use Prisma for all database operations
- Implement proper error handling
- Write descriptive commit messages

## File Organization
- Components in `/src/components/`
- API routes in `/src/app/api/`
- Database schemas in `/prisma/`
- Types in `/src/types/`
- Utilities in `/src/lib/`

## AI Assistant Instructions
- Always check CONTEXT.md for current project state
- Reference API.md for endpoint implementations
- Follow architecture patterns in ARCHITECTURE.md
- Use existing components before creating new ones
- Maintain consistency with established patterns
```

### `PROJECT_STATE.md` (Root of project)
```markdown
# Project State - [Date]

## Current Sprint: [Sprint Name]
**Focus**: [Main objectives]

## Latest Changes
- [Date]: [Brief description of changes]
- [Date]: [Brief description of changes]

## Current Working On
- [ ] [Feature/Bug being worked on]
- [ ] [Another task]

## Next Priorities
1. [Next task]
2. [Another priority]

## Known Issues
- [Issue description] - [Status]

## Tech Debt
- [Technical debt item]

## Dependencies Waiting On
- [External dependency]

## Environment Status
- Production: ✅ Healthy
- Staging: ✅ Healthy  
- Development: ✅ Healthy

## Quick Context for AI
This project is [brief description]. Currently implementing [current feature]. 
Main challenges: [challenges]. Patterns to follow: [patterns].

Last Updated: [Date] by [Developer]
```

### `docs/CONTEXT.md`
```markdown
# Project Context for AI Agents

## What This Project Does
[Brief description of the project's purpose and main functionality]

## Current Architecture
```
Frontend (Next.js) → API Routes → Prisma → Database
                   → External APIs (if any)
```

## Key Components
- **Authentication**: [How auth works]
- **Database**: [Schema overview]
- **API**: [Main endpoints]
- **Frontend**: [Key pages/components]

## Development Patterns
- [Pattern 1]: [When to use]
- [Pattern 2]: [When to use]

## Common Tasks
- Adding new API endpoint: [Steps]
- Creating new page: [Steps]
- Database changes: [Steps]

## Important Notes
- [Any critical information AI should know]
- [Gotchas or special considerations]

## Related Documentation
- Architecture: `docs/ARCHITECTURE.md`
- API: `docs/API.md`
- Workflow: `docs/WORKFLOW.md`
```

### `docs/API.md`
```markdown
# API Documentation

## Base URL
```
/api/v1
```

## Authentication
[How authentication works]

## Endpoints

### Users
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `GET /api/users/[id]` - Get user
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user

[Include request/response examples]

## Database Schema
```typescript
// Key models
interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}
```

## Error Handling
[How errors are handled and returned]
```

## 🤖 Using AI Effectively in Cursor

### 1. Context Commands
```bash
# In Cursor, use these commands:
@docs - Reference documentation
@api - Reference API docs
@schema - Reference database schema
@workflow - Reference development workflow
```

### 2. Smart Prompts for AI
```markdown
# Good prompts for Cursor AI:

"Looking at the current PROJECT_STATE.md, help me implement [feature] following the patterns in ARCHITECTURE.md"

"Based on the API.md, create a new endpoint for [purpose] that follows our established patterns"

"Check CONTEXT.md and help me debug this issue: [issue description]"

"Review the current codebase and update PROJECT_STATE.md with recent changes"
```

### 3. AI Workflow Integration
```markdown
# Before coding session:
1. Ask AI to review PROJECT_STATE.md
2. Update context with what you're working on
3. Reference relevant docs in prompts

# During coding:
1. Use @docs references in prompts
2. Ask AI to check consistency with existing patterns
3. Have AI validate against architecture docs

# After coding:
1. Ask AI to update PROJECT_STATE.md
2. Have AI suggest documentation updates
3. Use AI to write commit messages based on changes
```

## 📱 Notion Integration Commands

### Sync with Notion
```typescript
// Add to package.json scripts:
{
  "scripts": {
    "docs:sync": "node scripts/sync-notion.js",
    "docs:update": "node scripts/update-project-state.js"
  }
}
```

### Auto-update Script
```javascript
// scripts/update-project-state.js
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

async function updateProjectState() {
  // Read local PROJECT_STATE.md
  // Update corresponding Notion page
  // Sync both ways
}
```

## 🎯 Daily Workflow with AI

### Morning Setup
1. Open Cursor
2. Ask AI: "What was I working on last? Check PROJECT_STATE.md"
3. Ask AI: "What should I focus on today based on the current sprint?"

### During Development
1. Use context files in AI prompts
2. Ask AI to validate changes against architecture
3. Have AI suggest improvements based on established patterns

### End of Day
1. Ask AI: "Update PROJECT_STATE.md with today's progress"
2. Have AI identify any documentation that needs updating
3. Sync important changes to Notion

## 🔄 Keeping Context Fresh

### Auto-update Triggers
- Git hooks to update PROJECT_STATE.md
- Pre-commit hooks to validate documentation
- CI/CD pipeline to sync with Notion

### Weekly Reviews
- AI reviews all context files for accuracy
- Update architecture docs if patterns changed
- Sync major updates to Notion workspace

## 📞 AI Commands Reference

```markdown
# Context Commands
@PROJECT_STATE - Current project state
@CONTEXT - Project overview and patterns
@API - API documentation
@ARCHITECTURE - System architecture
@WORKFLOW - Development workflow

# Smart Prompts
"Based on @CONTEXT, implement [feature]"
"Following @ARCHITECTURE patterns, create [component]"
"Update @PROJECT_STATE with [changes]"
"Check @API and add endpoint for [purpose]"
```

This setup gives you rich context for AI while keeping everything accessible in Cursor and synced with Notion!