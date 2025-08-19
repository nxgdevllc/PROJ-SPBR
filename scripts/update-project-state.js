#!/usr/bin/env node

/**
 * Update Project State Script
 * Automatically updates PROJECT_STATE.md with latest git information
 */

const fs = require('fs')
const { execSync } = require('child_process')
const path = require('path')

function getGitInfo() {
  try {
    const latestCommit = execSync('git log -1 --format="%h - %s (%cr)"', { encoding: 'utf8' }).trim()
    const currentBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim()
    const uncommittedChanges = execSync('git status --porcelain', { encoding: 'utf8' }).trim()
    
    return {
      latestCommit,
      currentBranch,
      hasUncommittedChanges: uncommittedChanges.length > 0,
      uncommittedFiles: uncommittedChanges.split('\n').filter(line => line.length > 0)
    }
  } catch (error) {
    console.error('Error getting git info:', error.message)
    return null
  }
}

function updateProjectState() {
  const projectStatePath = path.join(process.cwd(), 'PROJECT_STATE.md')
  
  if (!fs.existsSync(projectStatePath)) {
    console.error('PROJECT_STATE.md not found in current directory')
    process.exit(1)
  }
  
  const gitInfo = getGitInfo()
  if (!gitInfo) {
    console.error('Could not retrieve git information')
    process.exit(1)
  }
  
  const currentContent = fs.readFileSync(projectStatePath, 'utf8')
  const now = new Date().toISOString().split('T')[0] // YYYY-MM-DD format
  
  // Update the "Last Updated" line
  const updatedContent = currentContent.replace(
    /^---\n\*\*Last Updated\*\*:.*$/m,
    `---\n**Last Updated**: ${now}`
  )
  
  // Add git information section if not present
  const gitSection = `
## 🔧 Development Status
- **Current Branch**: \`${gitInfo.currentBranch}\`
- **Latest Commit**: ${gitInfo.latestCommit}
- **Uncommitted Changes**: ${gitInfo.hasUncommittedChanges ? 'Yes' : 'No'}
${gitInfo.hasUncommittedChanges ? `  - Files: ${gitInfo.uncommittedFiles.length}` : ''}

`
  
  let finalContent
  if (updatedContent.includes('## 🔧 Development Status')) {
    // Replace existing git section
    finalContent = updatedContent.replace(
      /## 🔧 Development Status[\s\S]*?(?=##|---|\n$)/,
      gitSection
    )
  } else {
    // Add git section before the "Last Updated" line
    finalContent = updatedContent.replace(
      /---\n\*\*Last Updated\*\*:/,
      gitSection + '---\n**Last Updated**:'
    )
  }
  
  fs.writeFileSync(projectStatePath, finalContent)
  
  console.log(`✅ Updated PROJECT_STATE.md`)
  console.log(`📅 Current date: ${now}`)
  console.log(`🌿 Current branch: ${gitInfo.currentBranch}`)
  console.log(`📝 Latest commit: ${gitInfo.latestCommit}`)
  
  if (gitInfo.hasUncommittedChanges) {
    console.log(`⚠️  Uncommitted changes: ${gitInfo.uncommittedFiles.length} files`)
  }
}

// Run if called directly
if (require.main === module) {
  updateProjectState()
}

module.exports = { updateProjectState }
