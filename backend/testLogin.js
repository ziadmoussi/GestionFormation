const AuthService = require('./services/authService');
const db = require('./config/db');

async function test() {
    try {
        console.log('Testing login for: ziadmoussi@hotmail.fr');
        const loginData = await AuthService.login({
            email: 'ziadmoussi@hotmail.fr',
            password: 'zianocci209'
        });
        console.log('Login successful:', loginData);
        process.exit(0);
    } catch (error) {
        console.error('Login failed:', error.message);
        process.exit(1);
    }
}

test();
