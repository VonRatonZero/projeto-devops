# Usar imagem base do Nginx
FROM nginx:alpine

# Instalar dependências adicionais se necessário
RUN apk add --no-cache curl

# Copiar arquivos da aplicação para o container
COPY app/ /usr/share/nginx/html/

# Expor porta 80
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

# Comando para iniciar o Nginx
CMD ["nginx", "-g", "daemon off;"]