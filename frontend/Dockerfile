# Imagen base del servidor web
FROM nginx:alpine

# Configuracion del proxy inverso
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Archivos de la interfaz web
COPY index.html styles.css script.js /usr/share/nginx/html/

# Puerto interno del frontend
EXPOSE 80
