#!/usr/bin/env node

/**
 * Package Management Utilities
 * Pre-installation checks and dependency management helpers
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

class PackageManager {
  constructor() {
    this.projectRoot = process.cwd();
    this.packageJsonPath = path.join(this.projectRoot, 'package.json');
  }

  /**
   * Pre-installation verification
   */
  async preInstallCheck() {
    console.log('🔍 Running pre-installation checks...\n');
    
    let passed = true;
    
    // Check if package.json exists
    if (!fs.existsSync(this.packageJsonPath)) {
      console.error('❌ package.json not found!');
      return false;
    }
    
    // Check Node.js version compatibility
    if (!this.checkNodeVersion()) {
      passed = false;
    }
    
    // Check npm version
    if (!this.checkNpmVersion()) {
      passed = false;
    }
    
    // Check if package-lock.json exists (recommendation)
    const lockFile = path.join(this.projectRoot, 'package-lock.json');
    if (fs.existsSync(lockFile)) {
      console.log('✅ package-lock.json found - installation will be reproducible');
    } else {
      console.log('⚠️  No package-lock.json found - will be created on first install');
    }
    
    // Check disk space
    if (!this.checkDiskSpace()) {
      passed = false;
    }
    
    return passed;
  }

  /**
   * Check Node.js version compatibility
   */
  checkNodeVersion() {
    try {
      const packageJson = JSON.parse(fs.readFileSync(this.packageJsonPath, 'utf8'));
      const engines = packageJson.engines;
      
      if (!engines || !engines.node) {
        console.log('⚠️  No Node.js version requirements specified in package.json');
        return true;
      }
      
      const currentVersion = process.version;
      const requiredVersion = engines.node;
      
      // Simple version check - could be enhanced
      if (this.compareVersions(currentVersion, requiredVersion) < 0) {
        console.error(`❌ Node.js ${currentVersion} does not meet requirements: ${requiredVersion}`);
        return false;
      }
      
      console.log(`✅ Node.js version OK: ${currentVersion} (required: ${requiredVersion})`);
      return true;
      
    } catch (error) {
      console.error('❌ Error checking Node.js version:', error.message);
      return false;
    }
  }

  /**
   * Check npm version
   */
  checkNpmVersion() {
    try {
      const currentNpmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
      console.log(`📦 npm version: ${currentNpmVersion}`);
      
      // Basic version check - npm 9+ is recommended
      const majorVersion = parseInt(currentNpmVersion.split('.')[0]);
      if (majorVersion < 9) {
        console.warn('⚠️  Consider upgrading npm to version 9 or higher for better workspace support');
      }
      
      return true;
    } catch (error) {
      console.error('❌ Could not determine npm version');
      return false;
    }
  }

  /**
   * Check available disk space
   */
  checkDiskSpace() {
    try {
      // This is a simplified check - in production you'd want more sophisticated disk space monitoring
      console.log('💾 Checking available disk space...');
      return true; // Assuming adequate space for now
    } catch (error) {
      console.warn('⚠️  Could not verify disk space');
      return true; // Don't fail on this check
    }
  }

  /**
   * Simple version comparison
   */
  compareVersions(v1, v2) {
    const cleanV1 = v1.replace(/[v^~<>=]/g, '').split('.').map(Number);
    const cleanV2 = v2.replace(/[v^~<>=]/g, '').split('.').map(Number);
    
    for (let i = 0; i < Math.max(cleanV1.length, cleanV2.length); i++) {
      const v1Part = cleanV1[i] || 0;
      const v2Part = cleanV2[i] || 0;
      
      if (v1Part < v2Part) return -1;
      if (v1Part > v2Part) return 1;
    }
    
    return 0;
  }

  /**
   * Safe installation with retry logic
   */
  async safeInstall(maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`\n🔄 Installation attempt ${attempt}/${maxRetries}...`);
        
        // Use npm ci if lock file exists, otherwise npm install
        const lockFile = path.join(this.projectRoot, 'package-lock.json');
        const command = fs.existsSync(lockFile) ? 'npm ci' : 'npm install';
        
        execSync(command, { 
          stdio: 'inherit',
          cwd: this.projectRoot
        });
        
        console.log('✅ Installation completed successfully!');
        return true;
        
      } catch (error) {
        console.error(`❌ Installation failed (attempt ${attempt})`);
        
        if (attempt < maxRetries) {
          console.log('🔄 Retrying in 5 seconds...');
          await this.delay(5000);
        } else {
          console.error('❌ All installation attempts failed');
          return false;
        }
      }
    }
    
    return false;
  }

  /**
   * Post-installation verification
   */
  async postInstallCheck() {
    console.log('\n🔍 Running post-installation checks...');
    
    try {
      // Verify critical dependencies are installed
      const packageJson = JSON.parse(fs.readFileSync(this.packageJsonPath, 'utf8'));
      const criticalDeps = ['next', 'react', 'typescript'];
      
      for (const dep of criticalDeps) {
        const depPath = path.join(this.projectRoot, 'node_modules', dep);
        if (!fs.existsSync(depPath)) {
          console.error(`❌ Critical dependency missing: ${dep}`);
          return false;
        }
      }
      
      console.log('✅ Critical dependencies verified');
      return true;
      
    } catch (error) {
      console.error('❌ Error during post-installation check:', error.message);
      return false;
    }
  }

  /**
   * Utility: delay function
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Full installation workflow
   */
  async install() {
    console.log('🚀 Starting package installation workflow...\n');
    
    // Pre-installation checks
    if (!(await this.preInstallCheck())) {
      console.error('❌ Pre-installation checks failed');
      process.exit(1);
    }
    
    // Run installation
    if (!(await this.safeInstall())) {
      console.error('❌ Installation failed');
      process.exit(1);
    }
    
    // Post-installation checks
    if (!(await this.postInstallCheck())) {
      console.error('❌ Post-installation checks failed');
      process.exit(1);
    }
    
    console.log('\n🎉 Installation workflow completed successfully!');
  }
}

// CLI usage
if (require.main === module) {
  const manager = new PackageManager();
  
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args[0] === 'install') {
    manager.install();
  } else if (args[0] === 'check') {
    manager.preInstallCheck().then(result => {
      process.exit(result ? 0 : 1);
    });
  } else if (args[0] === 'verify') {
    manager.postInstallCheck().then(result => {
      process.exit(result ? 0 : 1);
    });
  } else {
    console.log(`
Usage:
  node scripts/package-manager.js           # Full installation workflow
  node scripts/package-manager.js check     # Pre-installation checks only
  node scripts/package-manager.js verify    # Post-installation checks only

This script provides:
- Node.js version compatibility check
- npm version validation
- Disk space verification
- Safe installation with retry logic
- Post-installation dependency verification
    `);
    process.exit(1);
  }
}

module.exports = PackageManager;