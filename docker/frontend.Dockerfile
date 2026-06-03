# docker/frontend.Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./

ENV NODE_ENV=production
RUN npm run web -- --non-interactive

EXPOSE 19006
CMD ["npm", "run", "web"]
