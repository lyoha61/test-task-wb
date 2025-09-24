FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

RUN chmod +x /app/entrypoint.sh

RUN npm run build

ENTRYPOINT ["/app/entrypoint.sh"]