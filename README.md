# README.md - Convergentes App

## Descripción del Proyecto

La aplicación Convergentes es una aplicación web de tres capas containerizada que utiliza Docker Compose para la orquestación. [1](#0-0) 

La arquitectura del sistema consta de:
- **Base de datos**: MongoDB 6 con autenticación
- **Backend**: Aplicación Node.js (ubicada en ./APPSC)
- **Frontend**: Servidor de desarrollo (ubicado en ./FAPPSC)

## Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- Docker
- Docker Compose
- Git (para clonar el repositorio)

## Pasos para Levantar la Aplicación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/IngElecSebas/Convergentes.git
cd Convergentes
```

### 2. Estructura del Proyecto

El proyecto contiene las siguientes carpetas principales:
- `APPSC/` - Código del backend
- `FAPPSC/` - Código del frontend
- `docker-compose.yml` - Archivo de orquestación

### 3. Configuración de los Servicios

#### Servicio MongoDB
- **Puerto**: 27017 [2](#0-1) 
- **Usuario**: admin [3](#0-2) 
- **Contraseña**: password123 [4](#0-3) 

#### Servicio Backend
- **Puerto**: 3000 [5](#0-4) 
- **Comando**: node src/index.js [6](#0-5) 
- **URI de MongoDB**: mongodb://admin:password123@mongo:27017/appdb?authSource=admin [7](#0-6) 

#### Servicio Frontend
- **Puerto**: 5173 [8](#0-7) 
- **Comando**: npm run dev -- --host [9](#0-8) 

### 4. Levantar la Aplicación

#### Opción 1: Construcción y ejecución en segundo plano
```bash
docker-compose up -d --build
```

#### Opción 2: Construcción y ejecución con logs visibles
```bash
docker-compose up --build
```

### 5. Verificar que los Servicios están Ejecutándose

```bash
docker-compose ps
```

Deberías ver tres contenedores en ejecución:
- `mongo_container` [10](#0-9) 
- `backend_container` [11](#0-10) 
- `frontend_container` [12](#0-11) 

### 6. Acceder a la Aplicación

Una vez que todos los servicios estén ejecutándose, puedes acceder a:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **MongoDB**: localhost:27017 (usando herramientas como MongoDB Compass)

### 7. Orden de Inicio de Servicios

Los servicios se inician en el siguiente orden debido a las dependencias configuradas: [13](#0-12) [14](#0-13) 

1. MongoDB (mongo)
2. Backend (depende de mongo)
3. Frontend (depende de backend)

## Comandos Útiles

### Detener la Aplicación
```bash
docker-compose down
```

### Ver Logs de un Servicio Específico
```bash
docker-compose logs [nombre_servicio]
# Ejemplos:
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongo
```

### Reconstruir un Servicio Específico
```bash
docker-compose build [nombre_servicio]
docker-compose up -d [nombre_servicio]
```

### Limpiar Volúmenes y Contenedores
```bash
docker-compose down -v
docker system prune -a
```

## Red de Comunicación

Todos los servicios se comunican a través de una red personalizada llamada `app_network`. [15](#0-14) 

## Política de Reinicio

Todos los servicios están configurados con `restart: always`, lo que significa que se reiniciarán automáticamente en caso de fallo. [16](#0-15) [17](#0-16) [18](#0-17) 

## Solución de Problemas

1. **Si los servicios no se inician**: Verifica que los puertos 27017, 3000 y 5173 no estén siendo utilizados por otros procesos.

2. **Si hay errores de construcción**: Asegúrate de que las carpetas `APPSC` y `FAPPSC` contengan los archivos necesarios (Dockerfile, package.json, etc.).

3. **Problemas de conectividad**: Verifica que la red `app_network` se haya creado correctamente con `docker network ls`.

## Notes

La aplicación utiliza Docker Compose versión 3.9 [19](#0-18)  y está configurada para desarrollo, como se evidencia por el comando de desarrollo del frontend que incluye el flag `--host` para permitir conexiones externas al contenedor.

## Configuración Adicional Requerida

### Modificación del Archivo axios.js

**IMPORTANTE**: Antes de levantar la aplicación, es necesario configurar la URL de la API en el frontend. <cite/>

#### Ubicación del Archivo
El archivo `axios.js` se encuentra en la carpeta del frontend (`./FAPPSC/`) y contiene la configuración de la URL base para las peticiones HTTP. <cite/>

#### Pasos para la Configuración

1. **Navegar al directorio del frontend**:
```bash
cd FAPPSC
```

2. **Localizar y editar el archivo axios.js**:
```bash
# Buscar el archivo axios.js (puede estar en src/ o en la raíz del frontend)
find . -name "axios.js" -type f
```

3. **Modificar la URL de la API**:
Abrir el archivo `axios.js` y cambiar la URL base de la API:

```javascript
// Cambiar de una URL local como:
// baseURL: 'http://localhost:3000'
// o
// baseURL: 'http://127.0.0.1:3000'

// A la URL del contenedor Docker:
baseURL: 'http://localhost:3000'
```

#### Configuraciones Comunes

**Para desarrollo local con Docker**:
```javascript
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});
```

**Para producción** (si se despliega en un servidor):
```javascript
const axiosInstance = axios.create({
  baseURL: 'http://[IP_DEL_SERVIDOR]:3000',
  timeout: 10000,
});
```

#### ¿Por qué es Necesario?

El frontend necesita saber dónde encontrar la API del backend. [1](#1-0)  Cuando los servicios se ejecutan en contenedores Docker, el frontend debe apuntar a `localhost:3000` para comunicarse con el backend que está expuesto en ese puerto.

### Verificación de la Configuración

Después de modificar el archivo `axios.js`:

1. **Reconstruir el contenedor del frontend**:
```bash
docker-compose build frontend
docker-compose up -d frontend
```

2. **Verificar la conectividad**:
   - Abrir el navegador en `http://localhost:5173`
   - Verificar en las herramientas de desarrollador (F12) que las peticiones HTTP se dirijan a `http://localhost:3000`

## Notes

Esta configuración es crítica porque sin ella, el frontend no podrá comunicarse correctamente con la API del backend, resultando en errores de conectividad. La URL debe coincidir exactamente con el puerto expuesto del servicio backend en el `docker-compose.yml`.

### Citations

**File:** docker-compose.yml (L1-43)
```yaml
version: "3.9"

services:
  mongo:
    image: mongo:6
    container_name: mongo_container
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password123
    ports:
      - "27017:27017"
    networks:
      - app_network

  backend:
    build: ./APPSC
    container_name: backend_container
    restart: always
    command: ["node", "src/index.js"]
    environment:
      - MONGO_URI=mongodb://admin:password123@mongo:27017/appdb?authSource=admin
    ports:
      - "3000:3000"
    depends_on:
      - mongo
    networks:
      - app_network

  frontend:
    build: ./FAPPSC
    container_name: frontend_container
    restart: always
    command: ["npm", "run", "dev", "--", "--host"]
    ports:
      - "5173:5173"
    depends_on:
      - backend
    networks:
      - app_network

networks:
  app_network:
```
