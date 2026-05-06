# Teslo Shop - RESTful API

Teslo Shop es una API robusta construida con **NestJS**, diseñada para gestionar una tienda virtual. Incluye funcionalidades esenciales como autenticación, gestión de productos, carga de archivos y documentación automática.

## 🚀 Tecnologías Utilizadas

- **Runtime:** [Node.js](https://nodejs.org/) (v18+)
- **Framework:** [NestJS](https://nestjs.com/)
- **Base de Datos:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [TypeORM](https://typeorm.io/)
- **Autenticación:** [Passport.js](https://www.passportjs.org/) & [JWT](https://jwt.io/)
- **Documentación:** [Swagger (OpenAPI)](https://swagger.io/)
- **Contenedores:** [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
- **Validación:** [Class-validator](https://github.com/typestack/class-validator) & [Class-transformer](https://github.com/typestack/class-transformer)

## 🛠️ Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu máquina local:

- [Node.js](https://nodejs.org/es/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

## 🏁 Configuración e Instalación

Sigue estos pasos para levantar el proyecto localmente:

### 1. Clonar el Repositorio

```bash
git clone https://github.com/Jos3-Lu1s/teslo-shop-backend.git
cd teslo-shop-backend
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Copia el archivo `.env.template` y renómbralo a `.env`.

```bash
cp .env.template .env
```

Luego, abre el archivo `.env` y completa las variables necesarias:

```env
DB_PASSWORD=MyStrongPassword
DB_NAME=TesloDB
DB_HOST=localhost
DB_PORT=6432
DB_USERNAME=postgres

PORT=3000
HOST_API=http://localhost:3000/api

JWT_SECRET=CualquierSecretKeySegura
```

> **Nota:** El `DB_PORT` en el `.env` debe coincidir con el puerto mapeado en el `docker-compose.yaml` (por defecto es `6432`).

### 4. Levantar la Infraestructura (Base de Datos)

Utiliza Docker Compose para iniciar la base de datos PostgreSQL:

```bash
docker-compose up -d
```

### 5. Ejecutar la Aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

### 6. Poblar la Base de Datos (Seed)

Para llenar la base de datos con datos de prueba iniciales (productos y usuarios), realiza una petición GET a:

```text
http://localhost:3000/api/seed
```

## 📖 Documentación de la API

Una vez que la aplicación esté en funcionamiento, puedes acceder a la documentación interactiva de Swagger en:

[http://localhost:3000/api](http://localhost:3000/api)

Aquí encontrarás todos los endpoints disponibles, los modelos de datos y podrás probar las peticiones directamente desde el navegador.

## 📁 Funcionalidades Principales

- **Autenticación y Autorización:** Registro de usuarios, login y protección de rutas mediante JWT y roles (admin, user, super-user).
- **Gestión de Productos:** CRUD completo de productos con soporte para múltiples imágenes, categorías, tallas y géneros.
- **Carga de Archivos:** Endpoint especializado para la subida de imágenes de productos.
- **Búsqueda y Paginación:** Búsqueda flexible de productos por término (ID, título, slug) y resultados paginados.
- **Seguridad:** Validación estricta de DTOs y manejo centralizado de excepciones de base de datos.
