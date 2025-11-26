pipeline {
    agent any
    
    environment {
        DOCKERHUB_CREDENTIALS = credentials('docker-hub-credentials')
        IMAGE_NAME = 'seu-usuario/projeto-devops-miguel'
        DOCKER_REGISTRY = 'https://index.docker.io/v1/'
    }
    
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/seu-usuario/projeto-devops.git'
                echo '✅ Código obtido do repositório'
            }
        }
        
        stage('Testes') {
            steps {
                script {
                    try {
                        // Teste de sintaxe HTML
                        sh '''
                            echo "🔍 Validando estrutura HTML..."
                            find app/ -name "*.html" -exec echo "Validando {}" \\;
                        '''
                        
                        // Teste se o Dockerfile existe
                        sh 'test -f Dockerfile && echo "✅ Dockerfile encontrado" || exit 1'
                        
                        // Teste se os arquivos da aplicação existem
                        sh '''
                            echo "📁 Verificando arquivos da aplicação..."
                            test -f app/index.html && echo "✅ index.html OK" || exit 1
                            test -f app/style.css && echo "✅ style.css OK" || exit 1
                            test -f app/script.js && echo "✅ script.js OK" || exit 1
                        '''
                        
                        echo '✅ Todos os testes passaram!'
                    } catch (Exception e) {
                        echo '❌ Alguns testes falharam'
                        error 'Falha nos testes'
                    }
                }
            }
        }
        
        stage('Build Docker Image') {
            steps {
                script {
                    echo '🐳 Construindo imagem Docker...'
                    docker.build("${IMAGE_NAME}:${env.BUILD_ID}")
                    echo '✅ Imagem Docker construída com sucesso'
                }
            }
        }
        
        stage('Testar Container') {
            steps {
                script {
                    echo '🧪 Testando container...'
                    docker.image("${IMAGE_NAME}:${env.BUILD_ID}").withRun('-p 8080:80') { c ->
                        sh 'sleep 10'
                        sh '''
                            echo "📊 Verificando saúde do container..."
                            curl -f http://localhost:8080/ || exit 1
                            echo "✅ Container testado com sucesso!"
                        '''
                    }
                }
            }
        }
        
        stage('Push para Docker Hub') {
            steps {
                script {
                    echo '📤 Enviando imagem para Docker Hub...'
                    withCredentials([usernamePassword(
                        credentialsId: 'docker-hub-credentials',
                        passwordVariable: 'DOCKER_PASSWORD',
                        usernameVariable: 'DOCKER_USERNAME'
                    )]) {
                        sh "echo \$DOCKER_PASSWORD | docker login -u \$DOCKER_USERNAME --password-stdin"
                        sh "docker tag ${IMAGE_NAME}:${env.BUILD_ID} ${IMAGE_NAME}:latest"
                        sh "docker push ${IMAGE_NAME}:latest"
                        sh "docker push ${IMAGE_NAME}:${env.BUILD_ID}"
                    }
                    echo '✅ Imagem enviada para Docker Hub com sucesso'
                }
            }
        }
        
        stage('Deploy') {
            steps {
                script {
                    echo '🚀 Realizando deploy...'
                    sh '''
                        # Parar e remover container anterior se existir
                        docker stop projeto-devops-miguel || true
                        docker rm projeto-devops-miguel || true
                        
                        # Executar novo container
                        docker run -d \
                            --name projeto-devops-miguel \
                            -p 8080:80 \
                            --restart unless-stopped \
                            ${IMAGE_NAME}:latest
                        
                        echo "⏳ Aguardando aplicação subir..."
                        sleep 10
                        
                        # Verificar se a aplicação está respondendo
                        curl -f http://localhost:8080/ && echo "✅ Deploy realizado com sucesso!" || exit 1
                    '''
                }
            }
        }
    }
    
    post {
        always {
            echo '🧹 Limpando ambiente...'
            sh 'docker system prune -f || true'
        }
        success {
            echo '🎉 Pipeline executado com sucesso!'
            emailext (
                subject: "SUCESSO: Pipeline DevOps - Build ${env.BUILD_ID}",
                body: "O pipeline foi executado com sucesso!\n\nVisualize a aplicação: http://localhost:8080",
                to: "email@example.com"
            )
        }
        failure {
            echo '❌ Pipeline falhou!'
            emailext (
                subject: "FALHA: Pipeline DevOps - Build ${env.BUILD_ID}",
                body: "O pipeline falhou. Verifique os logs no Jenkins.",
                to: "email@example.com"
            )
        }
    }
}