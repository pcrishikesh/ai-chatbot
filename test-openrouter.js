/**
 * OpenRouter Configuration Test
 * 
 * This script tests the OpenRouter API configuration
 * to help debug API key issues.
 */

import dotenv from 'dotenv';
import { validateOpenRouterConfig } from './services/aiService.js';

// Load environment variables
dotenv.config();

console.log('🧪 Testing OpenRouter Configuration...\n');

// Test configuration validation
const configCheck = validateOpenRouterConfig();

console.log('Configuration Check:');
console.log('  Success:', configCheck.success);
console.log('  Message:', configCheck.message);

if (configCheck.success) {
    console.log('\n✅ OpenRouter is properly configured!');
    console.log('\n📱 Next steps:');
    console.log('   1. Make sure backend is running: npm run dev');
    console.log('   2. Test the chat functionality');
    console.log('   3. Send a message to see AI responses');
} else {
    console.log('\n❌ OpenRouter configuration issue detected!');
    console.log('\n🔧 To fix this:');
    console.log('   1. Get your API key from: https://openrouter.ai/keys');
    console.log('   2. Update the .env file with your API key');
    console.log('   3. Restart the backend server');
    console.log('\n💡 Example .env entry:');
    console.log('   OPENROUTER_API_KEY=sk-or-v1-your-actual-api-key-here');
}

console.log('\n📋 Current Environment Variables:');
console.log('  OPENROUTER_API_KEY:', process.env.OPENROUTER_API_KEY ? 'Set' : 'Not set');
console.log('  OPENROUTER_BASE_URL:', process.env.OPENROUTER_BASE_URL || 'Not set');
console.log('  OPENROUTER_MODEL:', process.env.OPENROUTER_MODEL || 'Not set');
