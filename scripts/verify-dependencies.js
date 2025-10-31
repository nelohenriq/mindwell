#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Dependency Verification Script
 * Verifies all packages in package.json exist and are compatible
 */

class DependencyVerifier {
  constructor() {
    this.packageJsonPath = path.join(process.cwd(), 'package.json');
    this.errors = [];
    this.warnings = [];
    this.success = [];
  }

  async verifyPackage(packageName) {
    try {
      // Remove version range to get clean package name
      const cleanPackageName = packageName.replace(/[\^~<>=].*/, '').trim();
      
      // Get package info from npm
      const result = execSync(`npm view ${cleanPackageName} --json`, { 
        encoding: 'utf8',
        stdio: 'pipe'
      });
      
      const pkgInfo = JSON.parse(result);
      
      // Check if it's deprecated
      if (pkgInfo.deprecated) {
        this.warnings.push(`⚠️  ${cleanPackageName} is deprecated: ${pkgInfo.deprecated}`);
      } else {
        this.success.push(`✅ ${cleanPackageName} - Latest: ${pkgInfo.version}`);
      }
      
      return true;
    } catch (error) {
      this.errors.push(`❌ ${packageName} - NOT FOUND or ERROR`);
      return false;
    }
  }

  async verifyNodeCompatibility(packageName) {
    try {
      const result = execSync(`npm view ${packageName} engines --json`, { 
        encoding: 'utf8',
        stdio: 'pipe'
      });
      
      const engines = JSON.parse(result);
      const currentNode = process.version;
      
      if (engines.node) {
        // Simple version check - could be more sophisticated
        const minVersion = engines.node.replace(/[>=<~^]/g, '');
        const majorVersion = parseInt(minVersion.split('.')[0]);
        const currentMajor = parseInt(currentNode.replace('v', '').split('.')[0]);
        
        if (currentMajor < majorVersion) {
          this.warnings.push(`⚠️  ${packageName} requires Node ${engines.node}, you have ${currentNode}`);
        }
      }
    } catch (error) {
      // Engine info not available, that's OK
    }
  }

  async verifyAllDependencies() {
    console.log('🔍 Verifying all dependencies...\n');
    
    try {
      const packageJson = JSON.parse(fs.readFileSync(this.packageJsonPath, 'utf8'));
      const allDeps = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies
      };
      
      let allValid = true;
      
      for (const [name, version] of Object.entries(allDeps)) {
        const isValid = await this.verifyPackage(name);
        await this.verifyNodeCompatibility(name.replace(/[\^~<>=].*/, '').trim());
        if (!isValid) allValid = false;
        
        // Add small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      this.printResults();
      
      if (allValid && this.warnings.length === 0) {
        console.log('\n🎉 All dependencies are valid and available!');
        process.exit(0);
      } else {
        console.log('\n⚠️  Some issues found. Please review the output above.');
        process.exit(1);
      }
      
    } catch (error) {
      console.error('❌ Error reading package.json:', error.message);
      process.exit(1);
    }
  }

  printResults() {
    if (this.success.length > 0) {
      console.log('\n✅ Valid Packages:');
      this.success.forEach(msg => console.log(`  ${msg}`));
    }
    
    if (this.warnings.length > 0) {
      console.log('\n⚠️  Warnings:');
      this.warnings.forEach(msg => console.log(`  ${msg}`));
    }
    
    if (this.errors.length > 0) {
      console.log('\n❌ Errors:');
      this.errors.forEach(msg => console.log(`  ${msg}`));
    }
  }

  static async checkSinglePackage(packageName) {
    const verifier = new DependencyVerifier();
    await verifier.verifyPackage(packageName);
    return verifier;
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    // Verify all dependencies
    const verifier = new DependencyVerifier();
    verifier.verifyAllDependencies();
  } else if (args[0] === '--check' && args[1]) {
    // Check single package
    const verifier = new DependencyVerifier();
    await verifier.verifyPackage(args[1]);
    verifier.printResults();
  } else {
    console.log(`
Usage:
  node scripts/verify-dependencies.js           # Verify all dependencies
  node scripts/verify-dependencies.js --check <package-name>  # Check single package

Examples:
  node scripts/verify-dependencies.js
  node scripts/verify-dependencies.js --check react
  node scripts/verify-dependencies.js --check @prisma/client
    `);
    process.exit(1);
  }
}

module.exports = DependencyVerifier;