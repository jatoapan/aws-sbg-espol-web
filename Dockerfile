# Solo para desarrollo. En producción no hay contenedores: Cloudflare Pages sirve la web estática (D-37).
FROM node:24-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
EXPOSE 4321
# --host para que el servidor de desarrollo sea accesible desde fuera del contenedor.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
