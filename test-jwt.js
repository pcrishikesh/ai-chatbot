/**
 * JWT Token Test
 * 
 * This script tests JWT token generation and verification
 * to identify the "jwt malformed" error.
 */

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

console.log('🧪 Testing JWT Token Generation and Verification...\n');

try {
    // Test payload
    const payload = {
        id: '507f1f77bcf86cd799439011',
        email: 'test@example.com',
        name: 'Test User'
    };
    
    console.log('1. Generating JWT token...');
    console.log('   Payload:', payload);
    console.log('   Secret:', JWT_SECRET ? 'Configured' : 'Using default');
    console.log('   Expires:', JWT_EXPIRES_IN);
    
    // Generate token
    const token = jwt.sign(payload, JWT_SECRET, { 
        expiresIn: JWT_EXPIRES_IN 
    });
    
    console.log('   Generated token:', token.substring(0, 50) + '...');
    console.log('   Token length:', token.length);
    console.log('   Token parts:', token.split('.').length);
    
    console.log('\n2. Verifying JWT token...');
    
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('   ✅ Token verified successfully!');
    console.log('   Decoded payload:', decoded);
    
    console.log('\n3. Testing token format...');
    const tokenParts = token.split('.');
    console.log('   Header:', tokenParts[0]);
    console.log('   Payload:', tokenParts[1]);
    console.log('   Signature:', tokenParts[2].substring(0, 20) + '...');
    
    console.log('\n🎉 JWT test completed successfully!');
    console.log('\n💡 If you\'re still getting "jwt malformed" errors:');
    console.log('   1. Check if the token is being stored correctly in localStorage');
    console.log('   2. Check if the token is being sent correctly in the Authorization header');
    console.log('   3. Check if there are any special characters in the token');
    console.log('   4. Check if the token is being truncated or modified');
    
} catch (error) {
    console.error('❌ JWT test failed:', error.message);
    console.error('   Error type:', error.name);
    
    if (error.name === 'JsonWebTokenError') {
        console.log('\n🔧 JWT Error troubleshooting:');
        console.log('   1. Check JWT_SECRET in .env file');
        console.log('   2. Check if token is properly formatted');
        console.log('   3. Check if token is not expired');
    }
}
