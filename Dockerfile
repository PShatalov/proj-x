FROM node:24.7.0-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json tsconfig*.json ./
COPY ./src ./src

RUN npm install
RUN npm run build

FROM node:24.7.0-alpine

WORKDIR /usr/src/app

COPY package*.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3000

CMD ["npm", "start"]
