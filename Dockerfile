FROM node:20-alpine

LABEL org.opencontainers.image.source=https://github.com/ughd-stijn-castelyns/taskflow
LABEL org.opencontainers.image.description="TaskFlow demo application container image"
LABEL org.opencontainers.image.licenses=MIT

WORKDIR /app
COPY src/ ./src/
CMD ["node", "src/app.js"]

LABEL org.opencontainers.image.version="1.1.0"
