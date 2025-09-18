/**
 * Simple JWT Test
 * Test JWT token generation with the current configuration
 */

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production-12345';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

console.log('🧪 Testing JWT with current configuration...\n');

console.log('Configuration:');
console.log('  JWT_SECRET:', JWT_SECRET ? 'Set' : 'Not set');
console.log('  JWT_EXPIRES_IN:', JWT_EXPIRES_IN);
console.log('  Secret length:', JWT_SECRET.length);

try {
    // Test payload (similar to what the backend uses)
    const payload = {
        id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        name: 'Test User'
    };
    
    console.log('\nGenerating token...');
    const token = jwt.sign(payload, JWT_SECRET, { 
        expiresIn: JWT_EXPIRES_IN 
    });
    
    console.log('✅ Token generated successfully!');
    console.log('  Token length:', token.length);
    console.log('  Token parts:', token.split('.').length);
    console.log('  Token preview:', token.substring(0, 50) + '...');
    
    console.log('\nVerifying token...');
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('✅ Token verified successfully!');
    console.log('  Decoded payload:', decoded);
    
    console.log('\n🎉 JWT test passed! The configuration is working correctly.');
    
} catch (error) {
    console.error('❌ JWT test failed:', error.message);
    console.error('  Error type:', error.name);
}
