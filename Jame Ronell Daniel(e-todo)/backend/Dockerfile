FROM node:20-alpine

# Dossier de travail dans le container
WORKDIR /usr/src/app

# Installer les dépendances
COPY package*.json ./
RUN npm install

# Copier tout le code backend
COPY . .

# Ton serveur écoute sur le port 5000
EXPOSE 5000

# Dans package.json tu dois avoir : "start": "nodemon src/JS/index.js"
CMD ["npm", "start"]