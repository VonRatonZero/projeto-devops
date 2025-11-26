const http = require('http');

function testApplication() {
    console.log('🧪 Iniciando testes da aplicação...');
    
    // Teste de conectividade
    const options = {
        hostname: 'localhost',
        port: 8080,
        path: '/',
        method: 'GET',
        timeout: 5000
    };
    
    const req = http.request(options, (res) => {
        console.log(`✅ Status Code: ${res.statusCode}`);
        
        if (res.statusCode === 200) {
            console.log('✅ Teste de conectividade: PASSOU');
            process.exit(0);
        } else {
            console.log('❌ Teste de conectividade: FALHOU');
            process.exit(1);
        }
    });
    
    req.on('error', (error) => {
        console.log('❌ Erro no teste:', error.message);
        process.exit(1);
    });
    
    req.on('timeout', () => {
        console.log('❌ Timeout no teste');
        req.destroy();
        process.exit(1);
    });
    
    req.end();
}

testApplication();