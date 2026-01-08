const AuthService = require('../services/authService');
const dotenv = require('dotenv');
dotenv.config();

async function testLogin() {
    try {
        console.log('Testing login with ziadmoussi@hotmail.fr...');
        const result = await AuthService.login({
            email: 'ziadmoussi@hotmail.fr',
            password: 'zianocci209'
        });
        console.log('Login successful!');
        console.log('User Data:', JSON.stringify(result, null, 2));
        process.exit(0);
    } catch (error) {
        console.error('Login failed:', error.message);
        process.exit(1);
    }
}

testLogin();
