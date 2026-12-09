# Catálogo Digital de Documentos Administrativos

## 1. Descripción del proyecto

El Catálogo Digital de Documentos Administrativos es una aplicación web que permite consultar documentos mediante un sistema centralizado de búsqueda y filtrado.

El proyecto utiliza una arquitectura basada en dos servicios independientes: una API desarrollada en Python y una interfaz web implementada con HTML, CSS y JavaScript.

La aplicación se ejecuta mediante contenedores Docker y utiliza Docker Compose para administrar los servicios.

## 2. Tecnologías utilizadas

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Docker
- Docker Compose
- Nginx
- Git
- GitHub
- GitHub Actions

## 3. Estructura del proyecto

```text
catalogo-documental/
│
├── .github/
│   └── workflows/
│       └── ci-pipeline.yml
│
├── api/
│   ├── app.py
│   ├── documentos.json
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── compose.yaml
├── .env.example
├── .gitignore
└── README.md
```

## 4. Funcionalidades

- Consulta de documentos administrativos.
- Búsqueda por nombre y código.
- Filtrado por categoría.
- Visualización de versiones.
- Identificación del estado documental.
- Verificación de disponibilidad de la API.
- Actualización de los resultados de consulta.

## 5. Arquitectura

El sistema está compuesto por dos servicios:

**API:** desarrollada en Python, permite consultar los documentos almacenados en formato JSON.

**Frontend:** desarrollado con HTML, CSS y JavaScript, utiliza Nginx para servir la interfaz y redirigir las solicitudes hacia la API.

La comunicación entre ambos servicios se realiza mediante una red interna de Docker.

## 6. Configuración y ejecución

### Requisitos

- Docker Desktop.
- Docker Compose.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/pablinhodeus/catalogo-documental.git
cd catalogo-documental
```

### Configurar variables de entorno

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### Construir e iniciar los servicios

```bash
docker compose up -d --build --wait
```

### Acceder a la aplicación

Abrir en el navegador:

http://localhost:8080

### Verificar los contenedores

```bash
docker compose ps
```

### Detener los servicios

```bash
docker compose down
```

## 7. Endpoints de la API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /health | Verificar estado de la API |
| GET | /api/documentos | Obtener documentos |
| GET | /api/documentos?categoria=Normativa | Filtrar por categoría |
| GET | /api/documentos?buscar=DOC-001 | Buscar por código o nombre |

## 8. Integración continua (CI)

El proyecto incorpora GitHub Actions para automatizar las siguientes actividades:

1. Obtención del código fuente.
2. Preparación del entorno.
3. Validación de Docker Compose.
4. Construcción de imágenes Docker.
5. Inicio de los servicios.
6. Ejecución de pruebas funcionales.
7. Verificación de endpoints.
8. Simulación del proceso de despliegue.
9. Obtención de registros de diagnóstico.
10. Limpieza del entorno de pruebas.

El flujo se ejecuta automáticamente al realizar cambios en la rama principal (main) o al generar solicitudes de integración.

El despliegue implementado actualmente corresponde a una simulación y no publica la aplicación en un servidor externo.

## 9. Pruebas realizadas

Se verificó el funcionamiento de los siguientes componentes:

- Disponibilidad de la API.
- Consulta de los ocho documentos registrados.
- Filtrado de documentos por categoría.
- Búsqueda mediante código documental.
- Comunicación entre frontend y API.
- Construcción y ejecución de contenedores.
- Ejecución satisfactoria del pipeline de integración continua.

## 10. Repositorio

GitHub:

https://github.com/pablinhodeus/catalogo-documental

## 11. Conclusión

El proyecto permite implementar una solución de consulta documental mediante tecnologías de desarrollo web y contenedorización.

La incorporación de Docker facilita la ejecución de los servicios y GitHub Actions permite automatizar las validaciones del sistema, favoreciendo un proceso de integración continua y control de versiones.
