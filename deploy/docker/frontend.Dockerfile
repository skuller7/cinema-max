# Build context: repo root
#   docker build -f deploy/docker/frontend.Dockerfile -t cinema-max-frontend:<tag> .

# Stage 1: Angular production build
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx ng build --configuration production

# Stage 2: nginx serves the static build (same site config as www-1/2/3)
FROM nginx:1.27-alpine
COPY deploy/nginx/cinema-max.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/pki-projekat-shop/browser /var/www/cinema-max
EXPOSE 80
