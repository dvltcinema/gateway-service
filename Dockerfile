FROM node:22.19.0 AS builder

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build

FROM node:22.19.0  AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package.json ./

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

CMD ["node","dist/main"]