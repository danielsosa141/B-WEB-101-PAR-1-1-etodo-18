FROM nginx:alpine

# Dossier servi par nginx
WORKDIR /usr/share/nginx/html

# On copie tout ton front (HTML/CSS/JS)
COPY . .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
