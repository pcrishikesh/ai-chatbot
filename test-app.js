/**
 * Test Script for Chat App
 * 
 * This script tests the basic functionality of the chat application
 * to ensure everything is working correctly.
 */

const API_BASE_URL = 'http://localhost:3200/api';

async function testAPI() {
    console.log('🧪 Testing Chat App API...\n');
    
    try {
        // Test 1: Health Check
        console.log('1. Testing health check...');
        const healthResponse = await fetch(`${API_BASE_URL}/health`);
        const healthData = await healthResponse.json();
        console.log('✅ Health check:', healthData.status);
        
        // Test 2: AI Service Status
        console.log('\n2. Testing AI service status...');
        const aiResponse = await fetch(`${API_BASE_URL}/health/ai`);
        const aiData = await aiResponse.json();
        console.log('🤖 AI service:', aiData.status);
        if (aiData.status === 'unhealthy') {
            console.log('   💡 To enable AI: Add OPENROUTER_API_KEY to chat-backend/.env');
        }
        
        // Test 3: User Registration
        console.log('\n3. Testing user registration...');
        const testEmail = `test-${Date.now()}@example.com`;
        const signupResponse = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: 'Test User',
                email: testEmail,
                password: 'password123'
            }),
        });
        
        const signupData = await signupResponse.json();
        if (signupData.success) {
            console.log('✅ User registration successful');
            console.log('   User ID:', signupData.data.user._id);
            
            // Test 4: User Login
            console.log('\n4. Testing user login...');
            const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: testEmail,
                    password: 'password123'
                }),
            });
            
            const loginData = await loginResponse.json();
            if (loginData.success) {
                console.log('✅ User login successful');
                console.log('   Token received:', loginData.data.token ? 'Yes' : 'No');
                
                // Test 5: Send Message
                console.log('\n5. Testing message sending...');
                const messageResponse = await fetch(`${API_BASE_URL}/chat/message`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${loginData.data.token}`
                    },
                    body: JSON.stringify({
                        message: 'Hello, this is a test message!'
                    }),
                });
                
                const messageData = await messageResponse.json();
                if (messageData.success) {
                    console.log('✅ Message sent successfully');
                    console.log('   Chat ID:', messageData.data.chatId);
                    console.log('   Messages count:', messageData.data.messageCount);
                    console.log('   AI service status:', messageData.data.aiServiceStatus);
                } else {
                    console.log('❌ Message sending failed:', messageData.message);
                }
                
            } else {
                console.log('❌ User login failed:', loginData.message);
            }
            
        } else {
            console.log('❌ User registration failed:', signupData.message);
        }
        
        console.log('\n🎉 API testing completed!');
        console.log('\n📱 Next steps:');
        console.log('   1. Open http://localhost:3000 in your browser');
        console.log('   2. Sign up for a new account');
        console.log('   3. Start chatting!');
        console.log('   4. (Optional) Add OpenRouter API key for real AI responses');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('   1. Make sure backend is running: npm run dev (in chat-backend)');
        console.log('   2. Make sure frontend is running: npm run dev (in chat-frontend)');
        console.log('   3. Check if MongoDB is running');
    }
}

// Run the test
testAPI();
