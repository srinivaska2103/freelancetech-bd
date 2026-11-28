# -------------------------------------------------------------
# Production Dockerfile for Backend API (Node.js + Prisma)
# -------------------------------------------------------------
FROM node:20-alpine AS base

# Install OpenSSL for Prisma on Alpine Linux
RUN apk add --no-cache openssl libc6-compat

WORKDIR /app

# Install dependencies based on package.json & package-lock.json
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies and generate Prisma client
RUN npm ci --omit=dev
RUN npx prisma generate

# Copy source code
COPY . .

# Create uploads directory if not present
RUN mkdir -p uploads

# Expose backend port
EXPOSE 5000

ENV NODE_ENV=production
ENV PORT=5000

# Start server
CMD ["node", "src/server.js"]
