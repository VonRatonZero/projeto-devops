// Atualizar timestamp
function updateTimestamp() {
    const now = new Date();
    const timestamp = now.toLocaleString('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        dateStyle: 'full',
        timeStyle: 'medium'
    });
    document.getElementById('timestamp').textContent = timestamp;
}

// Atualizar informações do host
function updateHostInfo() {
    document.getElementById('hostname').textContent = window.location.hostname;
}

// Função de teste
function testFunction() {
    const testResult = document.getElementById('testResult');
    testResult.innerHTML = `
        <strong>✅ Teste executado com sucesso!</strong><br>
        <small>Data/Hora: ${new Date().toLocaleString('pt-BR')}</small><br>
        <small>User Agent: ${navigator.userAgent}</small>
    `;
    testResult.style.display = 'block';
}

// Verificar status da aplicação
function checkStatus() {
    const statusElement = document.getElementById('status');
    statusElement.className = 'status online';
    statusElement.innerHTML = '<span class="indicator"></span>Sistema Online e Funcional';
}

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', function() {
    updateTimestamp();
    updateHostInfo();
    checkStatus();
    
    // Atualizar timestamp a cada segundo
    setInterval(updateTimestamp, 1000);
    
    console.log('🚀 Aplicação DevOps inicializada com sucesso!');
});