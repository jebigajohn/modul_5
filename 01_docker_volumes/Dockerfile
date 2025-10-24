# Basisimage, meist von Dockerhub gezogen (ausser es ist lokal vorhanden)
FROM node:18

# Arbeitsverzeichnis im Container erstellen
WORKDIR /app

# Abhängigkeiten installieren
COPY . .
RUN npm install

EXPOSE 3000

# Container starten
CMD ["node", "index.js"]