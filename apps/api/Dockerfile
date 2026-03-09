FROM oven/bun:1-alpine AS base
WORKDIR /app

# Install dependencies
COPY package.json bun.lock ./
COPY apps/api/package.json ./apps/api/
COPY packages/core/package.json ./packages/core/
COPY packages/agents/package.json ./packages/agents/
RUN bun install --frozen-lockfile --production

# Copy source
COPY apps/api ./apps/api
COPY packages/core ./packages/core
COPY packages/agents ./packages/agents

WORKDIR /app/apps/api
EXPOSE 3001
CMD ["bun", "run", "src/index.ts"]
