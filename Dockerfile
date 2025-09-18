# Etapa de build
FROM node:22-alpine AS builder

WORKDIR /app

# Instalar herramientas del sistema necesarias
RUN apk add --no-cache git

# Copiar archivos de configuración de dependencias
COPY package*.json ./

# Instalar dependencias (incluyendo devDependencies para el build)
RUN npm install

# Instalar rimraf globalmente en el container
RUN npm install -g rimraf

# Copiar código fuente completo
COPY . .

# Ejecutar build (que usa: rimraf ./build && react-scripts build)
RUN npm run build

# Verificar que el build se completó correctamente
RUN echo "=== Build completed ===" && ls -la build/

# Etapa de producción
FROM node:22-alpine

WORKDIR /app

# Instalar serve para servir archivos estáticos
RUN npm install -g serve

# Copiar archivos construidos desde la carpeta 'build'
COPY --from=builder /app/build ./

# Verificar archivos copiados
RUN echo "=== Production files ===" && ls -la

# Exponer puerto 3000
EXPOSE 3000

# Servir la aplicación React
CMD ["serve", "-s", ".", "-l", "3000"]