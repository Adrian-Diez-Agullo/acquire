# Imagen base ligera
FROM node:22-slim

# Directorio de trabajo
WORKDIR /usr/src/app

# Copiar dependencias
COPY package*.json ./

# Instalar librerías
RUN npm ci --omit=dev

# Copiar el código fuente
COPY . .

# Exponer el puerto del contrato (3001)
EXPOSE 3001

# Comando de arranque
CMD ["node", "server.js"]