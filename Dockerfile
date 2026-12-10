# syntax=docker/dockerfile:1
# Image multi-étapes Node 22.
#   docker build -t nextjs-prisma-test .                            -> image de l'application (étape "runner")
#   docker build --target migrator -t nextjs-prisma-test-migrate .  -> image qui applique les migrations

FROM node:22-alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 \
    DO_NOT_TRACK=1

# --- Dépendances (toutes, y compris la CLI Prisma) --------------------------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# --- Migrations : à lancer une fois par déploiement, avant l'application -----
# Contient la CLI Prisma, le contrat et le dossier migrations/.
# Exige DATABASE_URL dans l'environnement.
FROM base AS migrator
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY package.json prisma.config.ts ./
COPY src/prisma ./src/prisma
COPY migrations ./migrations
USER node
CMD ["npx", "prisma", "db", "migrate", "--no-advance-ref"]

# --- Build Next.js (aucun accès à la base nécessaire) ------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# --- Application : serveur Node autonome (.next/standalone) ------------------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
