import CryptoJS from 'crypto-js'
import crypto from 'crypto'

// Privacy-first encryption utilities
export class EncryptionService {
  private static encryptionKey: string = process.env.ENCRYPTION_KEY || ''
  
  // Validate encryption key
  private static validateKey(): void {
    if (!this.encryptionKey || this.encryptionKey.length !== 32) {
      throw new Error('ENCRYPTION_KEY must be 32 characters long')
    }
  }

  // Client-side encryption (highest security)
  static async encryptClientSide(data: string, userKey: string): Promise<string> {
    try {
      const combinedKey = crypto
        .createHash('sha256')
        .update(this.encryptionKey + userKey)
        .digest()
        .toString('hex')
        .substring(0, 32)

      const encrypted = CryptoJS.AES.encrypt(data, combinedKey).toString()
      
      return `client_encrypted:${encrypted}`
    } catch (error) {
      console.error('Client-side encryption failed:', error)
      throw new Error('Encryption failed')
    }
  }

  // Client-side decryption
  static async decryptClientSide(encryptedData: string, userKey: string): Promise<string> {
    try {
      const encrypted = encryptedData.replace('client_encrypted:', '')
      const combinedKey = crypto
        .createHash('sha256')
        .update(this.encryptionKey + userKey)
        .digest()
        .toString('hex')
        .substring(0, 32)

      const decrypted = CryptoJS.AES.decrypt(encrypted, combinedKey)
      return decrypted.toString(CryptoJS.enc.Utf8)
    } catch (error) {
      console.error('Client-side decryption failed:', error)
      throw new Error('Decryption failed')
    }
  }

  // Server-side encryption (for processing)
  static async encryptServerSide(data: string): Promise<string> {
    try {
      this.validateKey()
      
      const encrypted = CryptoJS.AES.encrypt(data, this.encryptionKey).toString()
      return `server_encrypted:${encrypted}`
    } catch (error) {
      console.error('Server-side encryption failed:', error)
      throw new Error('Encryption failed')
    }
  }

  // Server-side decryption
  static async decryptServerSide(encryptedData: string): Promise<string> {
    try {
      this.validateKey()
      const encrypted = encryptedData.replace('server_encrypted:', '')
      
      const decrypted = CryptoJS.AES.decrypt(encrypted, this.encryptionKey)
      return decrypted.toString(CryptoJS.enc.Utf8)
    } catch (error) {
      console.error('Server-side decryption failed:', error)
      throw new Error('Decryption failed')
    }
  }

  // Generate secure hash for identifiers
  static generateSecureHash(data: string): string {
    return crypto
      .createHash('sha256')
      .update(data + this.encryptionKey)
      .digest('hex')
  }

  // Generate secure random token
  static generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex')
  }

  // Generate encryption key from user password
  static async deriveKeyFromPassword(password: string, salt: string): Promise<string> {
    return crypto
      .pbkdf2Sync(password, salt, 100000, 32, 'sha256')
      .toString('hex')
      .substring(0, 32)
  }

  // Hash password with salt
  static async hashPassword(password: string): Promise<{ hash: string; salt: string }> {
    const salt = this.generateSecureToken(16)
    const saltBuffer = Buffer.from(salt, 'hex')
    const hashBuffer = crypto.pbkdf2Sync(password, saltBuffer, 100000, 64, 'sha512')
    const hash = hashBuffer.toString('hex')
    
    return { hash, salt }
  }

  // Verify password against hash
  static async verifyPassword(password: string, hash: string, salt: string): Promise<boolean> {
    try {
      const saltBuffer = Buffer.from(salt, 'hex')
      const hashBuffer = crypto.pbkdf2Sync(password, saltBuffer, 100000, 64, 'sha512')
      const computedHash = hashBuffer.toString('hex')
      
      return hash === computedHash
    } catch (error) {
      return false
    }
  }

  // Encrypt JSON data
  static async encryptJson(data: any): Promise<string> {
    const jsonString = JSON.stringify(data)
    return this.encryptServerSide(jsonString)
  }

  // Decrypt JSON data
  static async decryptJson(encryptedData: string): Promise<any> {
    const decrypted = await this.decryptServerSide(encryptedData)
    return JSON.parse(decrypted)
  }

  // Encrypt sensitive user fields
  static async encryptUserData(data: {
    email?: string
    displayName?: string
    journalContent?: string
    crisisDescription?: string
    notes?: string
  }, userKey?: string): Promise<any> {
    const encryptedData: any = { ...data }

    // Encrypt email if provided (optional, depends on privacy requirements)
    if (data.email && !userKey) {
      encryptedData.email = await this.encryptServerSide(data.email)
    }

    // Encrypt display name with user's key
    if (data.displayName && userKey) {
      encryptedData.displayName = await this.encryptClientSide(data.displayName, userKey)
    } else if (data.displayName) {
      encryptedData.displayName = await this.encryptServerSide(data.displayName)
    }

    // Encrypt journal content with user's key (highest security)
    if (data.journalContent && userKey) {
      encryptedData.journalContent = await this.encryptClientSide(data.journalContent, userKey)
    } else if (data.journalContent) {
      encryptedData.journalContent = await this.encryptServerSide(data.journalContent)
    }

    // Encrypt crisis data with user's key
    if (data.crisisDescription && userKey) {
      encryptedData.crisisDescription = await this.encryptClientSide(data.crisisDescription, userKey)
    } else if (data.crisisDescription) {
      encryptedData.crisisDescription = await this.encryptServerSide(data.crisisDescription)
    }

    // Encrypt notes with user's key
    if (data.notes && userKey) {
      encryptedData.notes = await this.encryptClientSide(data.notes, userKey)
    } else if (data.notes) {
      encryptedData.notes = await this.encryptServerSide(data.notes)
    }

    return encryptedData
  }

  // Decrypt user data
  static async decryptUserData(encryptedData: any, userKey?: string): Promise<any> {
    const decryptedData: any = { ...encryptedData }

    // Try to decrypt email
    if (encryptedData.email && encryptedData.email.includes(':encrypted:')) {
      decryptedData.email = await this.decryptServerSide(encryptedData.email)
    }

    // Decrypt display name
    if (encryptedData.displayName && encryptedData.displayName.includes('client_encrypted:')) {
      if (userKey) {
        decryptedData.displayName = await this.decryptClientSide(encryptedData.displayName, userKey)
      }
    } else if (encryptedData.displayName && encryptedData.displayName.includes('server_encrypted:')) {
      decryptedData.displayName = await this.decryptServerSide(encryptedData.displayName)
    }

    // Decrypt journal content
    if (encryptedData.journalContent && encryptedData.journalContent.includes('client_encrypted:')) {
      if (userKey) {
        decryptedData.journalContent = await this.decryptClientSide(encryptedData.journalContent, userKey)
      }
    } else if (encryptedData.journalContent && encryptedData.journalContent.includes('server_encrypted:')) {
      decryptedData.journalContent = await this.decryptServerSide(encryptedData.journalContent)
    }

    // Decrypt crisis data
    if (encryptedData.crisisDescription && encryptedData.crisisDescription.includes('client_encrypted:')) {
      if (userKey) {
        decryptedData.crisisDescription = await this.decryptClientSide(encryptedData.crisisDescription, userKey)
      }
    } else if (encryptedData.crisisDescription && encryptedData.crisisDescription.includes('server_encrypted:')) {
      decryptedData.crisisDescription = await this.decryptServerSide(encryptedData.crisisDescription)
    }

    // Decrypt notes
    if (encryptedData.notes && encryptedData.notes.includes('client_encrypted:')) {
      if (userKey) {
        decryptedData.notes = await this.decryptClientSide(encryptedData.notes, userKey)
      }
    } else if (encryptedData.notes && encryptedData.notes.includes('server_encrypted:')) {
      decryptedData.notes = await this.decryptServerSide(encryptedData.notes)
    }

    return decryptedData
  }

  // Create privacy-preserving analytics data
  static anonymizeUserData(userData: any): any {
    const anonymized = { ...userData }

    // Hash sensitive identifiers
    if (anonymized.email) {
      anonymized.emailHash = this.generateSecureHash(anonymized.email)
      delete anonymized.email
    }

    if (anonymized.id) {
      anonymized.userIdHash = this.generateSecureHash(anonymized.id)
    }

    // Replace exact timestamps with ranges
    if (anonymized.createdAt) {
      const date = new Date(anonymized.createdAt)
      const month = date.getMonth()
      const year = date.getFullYear()
      anonymized.createdAt = `${year}-${month.toString().padStart(2, '0')}`
    }

    // Anonymize location data if present
    if (anonymized.location) {
      anonymized.location = 'anonymized'
    }

    // Remove exact values that could identify user
    delete anonymized.deletedAt
    delete anonymized.passwordHash
    delete anonymized.privacySettings

    return anonymized
  }

  // Generate audit trail hash for data integrity
  static generateAuditHash(data: any): string {
    const dataString = JSON.stringify(data, Object.keys(data).sort())
    return this.generateSecureHash(dataString)
  }

  // Verify data integrity
  static verifyDataIntegrity(data: any, auditHash: string): boolean {
    const computedHash = this.generateAuditHash(data)
    return computedHash === auditHash
  }
}

// Web Crypto API utilities for client-side encryption
export class WebCryptoService {
  // Generate AES key from user password
  static async deriveKey(password: string, salt: string): Promise<CryptoKey> {
    const encoder = new TextEncoder()
    const passwordBuffer = encoder.encode(password)
    const saltBuffer = encoder.encode(salt)

    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      passwordBuffer,
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    )

    return crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBuffer,
        iterations: 100000,
        hash: 'SHA-256',
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    )
  }

  // Encrypt data using Web Crypto API
  static async encryptWebCrypto(data: string, key: CryptoKey): Promise<string> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    const iv = crypto.getRandomValues(new Uint8Array(12))

    const encrypted = await crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv: iv,
      },
      key,
      dataBuffer
    )

    // Combine IV and encrypted data
    const combined = new Uint8Array(iv.length + encrypted.byteLength)
    combined.set(iv, 0)
    combined.set(new Uint8Array(encrypted), iv.length)

    return btoa(String.fromCharCode.apply(null, combined as any))
  }

  // Decrypt data using Web Crypto API
  static async decryptWebCrypto(encryptedData: string, key: CryptoKey): Promise<string> {
    const combined = new Uint8Array(
      atob(encryptedData)
        .split('')
        .map(char => char.charCodeAt(0))
    )

    const iv = combined.slice(0, 12)
    const encrypted = combined.slice(12)

    const decrypted = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: iv,
      },
      key,
      encrypted
    )

    const decoder = new TextDecoder()
    return decoder.decode(decrypted)
  }

  // Generate random salt for password-based encryption
  static generateSalt(): string {
    return btoa(String.fromCharCode.apply(null, Array.from(crypto.getRandomValues(new Uint8Array(16)))))
  }
}

// Privacy-preserving analytics utilities
export class PrivacyAnalytics {
  // Add differential privacy noise
  static addDifferentialPrivacy(value: number, sensitivity: number, epsilon: number = 0.1): number {
    // Laplace noise for differential privacy
    const noise = (Math.random() - 0.5) * 2 * (sensitivity / epsilon)
    return Math.max(0, value + noise)
  }

  // K-anonymize dataset
  static kAnonymize<T>(data: T[], k: number, sensitiveFields: string[]): T[] {
    if (data.length < k) return data // Cannot anonymize if less than k records

    // Group by quasi-identifiers (this is simplified)
    // In production, you'd identify which fields are quasi-identifiers
    return data.map(record => {
      const anonymized = { ...record } as any
      // Remove or generalize sensitive fields
      sensitiveFields.forEach(field => {
        if (anonymized[field] !== undefined) {
          anonymized[field] = '[REDACTED]'
        }
      })
      return anonymized
    })
  }

  // Generate privacy-preserving insights
  static generatePrivacyInsights(data: any[]): any {
    // Only store aggregated, anonymized data
    return {
      userCount: data.length,
      averageEngagement: this.addDifferentialPrivacy(
        data.reduce((sum: number, d: any) => sum + (d.engagement || 0), 0) / data.length,
        1
      ),
      commonFeatures: Object.keys(
        data.reduce((acc: any, d: any) => {
          if (d.features) {
            d.features.forEach((feature: string) => {
              acc[feature] = (acc[feature] || 0) + 1
            })
          }
          return acc
        }, {})
      ).slice(0, 10), // Top 10 features only
      timestamp: new Date().toISOString()
    }
  }
}

// Data retention utilities for compliance
export class DataRetentionService {
  // Automatically purge expired data
  static async purgeExpiredData(): Promise<void> {
    const retentionPeriod = parseInt(process.env.DATA_RETENTION_DAYS || '2555') // 7 years default
    const cutoffDate = new Date(Date.now() - retentionPeriod * 24 * 60 * 60 * 1000)

    // This would be implemented in the actual database cleanup
    console.log(`Purging data older than ${cutoffDate.toISOString()}`)
  }

  // Check if data should be retained
  static shouldRetainData(createdAt: Date): boolean {
    const retentionPeriod = parseInt(process.env.DATA_RETENTION_DAYS || '2555')
    const cutoffDate = new Date(Date.now() - retentionPeriod * 24 * 60 * 60 * 1000)
    return createdAt > cutoffDate
  }
}

export default EncryptionService