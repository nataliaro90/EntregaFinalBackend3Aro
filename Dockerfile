# Dockerfile

# 1. ETAPA BASE (Build)
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .


# 2. ETAPA FINAL (Production)
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src
COPY --from=builder /app/routers ./routers
COPY --from=builder /app/utils ./utils
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

CMD ["npm", "start"]