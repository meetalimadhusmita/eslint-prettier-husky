#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🐶 Setting up Husky...');

try {
  // Install husky
  execSync('npx husky-init && npm install', { stdio: 'inherit' });
  
  // Create pre-commit hook
  const preCommitPath = path.join(process.cwd(), '.husky', 'pre-commit');
  const preCommitContent = `#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
`;
  
  fs.writeFileSync(preCommitPath, preCommitContent);
  fs.chmodSync(preCommitPath, '755');
  
  console.log('✅ Husky setup complete!');
} catch (error) {
  console.error('❌ Error setting up Husky:', error.message);
}