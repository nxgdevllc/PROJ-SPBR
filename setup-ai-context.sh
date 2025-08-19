#!/bin/bash
# Save as setup-ai-context.sh and run in your project root

echo "🚀 Setting up AI Agent Context Documentation..."

# Create directories
mkdir -p .cursor docs scripts .vscode

# Create .cursorrules
cat > .cursorrules << 'EOF'
# Cursor Rules for Project

## Tech Stack Context
- Frontend: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui
- Backend: Prisma + PostgreSQL/Supabase
- Deployment: Vercel

## AI Assistant Guidelines
- Always check PROJECT_STATE.md for current context
- Reference docs/CONTEXT.md for project overview
- Follow established patterns
- Use TypeScript strict mode
- Implement proper error handling
EOF

# Create PROJECT_STATE.md
cat > PROJECT_STATE.md << 'EOF'
# Project State - $(date +%Y-%m-%d)

## 🎯 Current Sprint: Initial Setup
**Main Focus**: Setting up development environment and AI context

## 🔄 Latest Changes
- **$(date +%Y-%m-%d)**: Initial setup of AI context documentation

## 🚧 Currently Working On
- [ ] Project setup and configuration
- [ ] Development environment setup

## 🤖 AI Context Summary
**What this project does**: [Brief description]
**Current phase**: Initial setup
**Patterns to follow**: Next.js + TypeScript + Prisma

---
**Last Updated**: $(date +%Y-%m-%d)
EOF

# Create docs/CONTEXT.md
cat > docs/CONTEXT.md << 'EOF'
# Project Context for AI Agents

## 📖 What This Project Does
[Describe your project's purpose]

## 🏗️ Tech Stack
- Frontend: Next.js 15 + TypeScript + Tailwind
- Backend: Prisma + PostgreSQL
- Deployment: Vercel

## 🎯 Development Patterns
- Use TypeScript strict mode
- Follow Next.js App Router conventions
- Use Prisma for database operations
- Implement proper error handling

## 🤖 AI Guidelines
- Check PROJECT_STATE.md for current status
- Follow patterns in this document
- Reference existing code before creating new
EOF

# Create Cursor settings
cat > .vscode/settings.json << 'EOF'
{
  "cursor.aiEnabled": true,
  "files.associations": {
    "*.cursorrules": "markdown"
  },
  "editor.formatOnSave": true
}
EOF

echo "✅ Setup complete!"
echo "📝 Next steps:"
echo "1. Update PROJECT_STATE.md with your project info"
echo "2. Fill in docs/CONTEXT.md with your project details"
echo "3. Add your Anthropic API key to Cursor settings"
echo "4. Start using @PROJECT_STATE and @CONTEXT in prompts"