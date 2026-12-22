FROM node:24-bookworm-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci

RUN apt-get update \
    && apt-get install -y --no-install-recommends git ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]