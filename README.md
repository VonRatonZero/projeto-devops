# 🚀 Projeto DevOps - CI/CD Pipeline

Projeto integrador para demonstração de práticas DevOps com pipeline completo de CI/CD.

## 📋 Descrição

Este projeto implementa um pipeline DevOps completo para uma aplicação web simples, incluindo:

- ✅ Versionamento com Git/GitHub
- ✅ Containerização com Docker
- ✅ Integração Contínua com Jenkins
- ✅ Entrega Contínua com Deploy Automático
- ✅ Testes Automatizados

## 🏗️ Estrutura do Projeto
projeto-devops/
├── app/ # Aplicação web
│ ├── index.html
│ ├── style.css
│ └── script.js
├── Dockerfile # Configuração do container
├── docker-compose.yml # Orquestração
├── Jenkinsfile # Pipeline CI/CD
├── tests/ # Scripts de teste
└── README.md


## 🛠️ Tecnologias Utilizadas

- **Git & GitHub**: Versionamento e colaboração
- **Docker**: Containerização
- **Docker Hub**: Registry de imagens
- **Jenkins**: Automação CI/CD
- **HTML/CSS/JS**: Aplicação web
- **NGINX**: Servidor web

## 🚀 Como Executar

### Localmente com Docker

```bash
# Build da imagem
docker build -t projeto-devops .

# Executar container
docker run -d -p 8080:80 --name projeto-devops projeto-devops

# Acessar aplicação
open http://localhost:8080

# Com Docker Compose
docker-compose up -d

🔧 Pipeline CI/CD
O pipeline Jenkins inclui as seguintes etapas:

Checkout: Obter código do GitHub
Testes: Validação de arquivos e estrutura
Build: Construção da imagem Docker
Teste de Container: Validação do container
Push: Envio para Docker Hub
Deploy: Implantação automática

📊 Monitoramento
A aplicação inclui:

Status online/offline
Informações do container
Timestamp atualizado
Testes de funcionalidade

👥 Desenvolvido por
Miguel - Projeto Integrador DevOps

📝 Licença
Este projeto é para fins educacionais.
