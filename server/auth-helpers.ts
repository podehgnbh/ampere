import crypto from 'crypto';
import { scrypt, randomBytes } from 'crypto';
import { promisify } from 'util';

const scryptAsync = promisify(scrypt);

/**
 * تشفير كلمة المرور باستخدام scrypt
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString('hex')}`;
}

/**
 * التحقق من كلمة المرور
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const [salt, key] = hash.split(':');
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return key === derivedKey.toString('hex');
}

/**
 * توليد رمز التحقق الثنائي (TOTP)
 */
export function generateTOTPSecret(): string {
  return randomBytes(32).toString('base64');
}

/**
 * توليد كود التحقق الثنائي (6 أرقام)
 */
export function generateTOTPCode(secret: string): string {
  const time = Math.floor(Date.now() / 1000 / 30);
  const buffer = Buffer.alloc(8);
  buffer.writeBigInt64BE(BigInt(time));
  
  const hash = crypto.createHmac('sha1', Buffer.from(secret, 'base64'));
  hash.update(buffer);
  const digest = hash.digest();
  
  const offset = digest[digest.length - 1] & 0xf;
  const code = (digest[offset] & 0x7f) << 24 |
    (digest[offset + 1] & 0xff) << 16 |
    (digest[offset + 2] & 0xff) << 8 |
    (digest[offset + 3] & 0xff);
  
  return (code % 1000000).toString().padStart(6, '0');
}

/**
 * التحقق من كود التحقق الثنائي
 */
export function verifyTOTPCode(secret: string, code: string, window: number = 1): boolean {
  const time = Math.floor(Date.now() / 1000 / 30);
  
  for (let i = -window; i <= window; i++) {
    const buffer = Buffer.alloc(8);
    buffer.writeBigInt64BE(BigInt(time + i));
    
    const hash = crypto.createHmac('sha1', Buffer.from(secret, 'base64'));
    hash.update(buffer);
    const digest = hash.digest();
    
    const offset = digest[digest.length - 1] & 0xf;
    const testCode = (digest[offset] & 0x7f) << 24 |
      (digest[offset + 1] & 0xff) << 16 |
      (digest[offset + 2] & 0xff) << 8 |
      (digest[offset + 3] & 0xff);
    
    if ((testCode % 1000000).toString().padStart(6, '0') === code) {
      return true;
    }
  }
  
  return false;
}

/**
 * توليد رمز فريد للمستخدم
 */
export function generateUserToken(): string {
  return randomBytes(32).toString('hex');
}

/**
 * توليد كود اشتراك فريد
 */
export function generateSubscriptionCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code.match(/.{1,4}/g)?.join('-') || code;
}
