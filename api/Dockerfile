FROM python:3.12-slim

# Variables de configuracion de Python
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Directorio de trabajo
WORKDIR /app

# Instalacion de dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copia de los archivos de la API
COPY app.py documentos.json ./

# Creacion de usuario sin privilegios
RUN useradd --create-home appuser
USER appuser

# Puerto interno de la API
EXPOSE 5000

# Inicio del servicio
CMD ["python", "app.py"]
