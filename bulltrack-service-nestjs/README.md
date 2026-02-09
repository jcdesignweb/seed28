# 🚀 NestJS Server – Hexagonal Architecture & DDD

Backend server desarrollado con **NestJS**, siguiendo principios de **Domain-Driven Design (DDD)** y **Arquitectura Hexagonal (Ports & Adapters)**.  
El objetivo principal es mantener un **core de dominio aislado**, altamente testeable y desacoplado de frameworks, infraestructura y detalles técnicos.

---

## 🧱 Principios y Enfoque

Este proyecto se construyó sobre los siguientes pilares:

- **Domain-Driven Design (DDD)**
  - Dominio rico y expresivo
  - Entidades, Value Objects y Errores de Dominio
  - Reglas de negocio encapsuladas
- **Arquitectura Hexagonal**
  - Separación clara entre:
    - Dominio
    - Aplicación
    - Infraestructura
  - Uso de **Ports (interfaces)** para invertir dependencias
- **Clean Architecture**
  - El dominio no depende de NestJS ni de TypeORM
  - Infraestructura como detalle intercambiable
- **Alta cohesión y bajo acoplamiento**
- **Preparado para escalar**

---

## 🛠️ Stack Tecnológico

- **Node.js**
- **NestJS**
- **TypeORM**
- **JWT Authentication**
- **PostgreSQL** (o compatible)
- **TypeScript**

---

## 📁 Estructura del Proyecto

```bash
src
├── app.module.ts
├── main.ts
├── data-source.ts
│
├── database
│   ├── migrations
│   └── seeds
│
├── libs
│   └── ddd
│       ├── entity.base.ts
│       ├── repository.base.ts
│       └── value-object.base.ts
│
├── modules
│   ├── auth
│   ├── bull
│   ├── favorite
│   ├── user
│   ├── health
│   └── shared

```


## Requisitos 
Para poder levantar el proyecto es necesario tener instalado:
- <b>Docker</b> + <b>Docker-compose</b>
- Node.js (npm)


## ⚙️ Variables de Entorno

El proyecto utiliza variables de entorno para la configuración del servidor, base de datos y autenticación.

Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
PORT=3000

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=root
POSTGRES_PASSWORD=r00t
POSTGRES_DB=bulltrack-db

JWT_SECRET=this-is-the-best-key
```

## 🗄️ Base de Datos y Migraciones

### Generación inicial del schema (no ejecutar)
```
npx typeorm-ts-node-commonjs migration:generate \
  src/database/migrations/init \
  -d src/data-source.ts
```

### Ejecutar migraciones

```
npx typeorm-ts-node-commonjs migration:run \
  -d src/data-source.ts
```

### 🌱 Seeders

```
npm run db:seed
```


### Correr el proyecto
```
npm start
```

### URL Swagger
```
http://localhost:3000/api/docs
```

## 👨‍💻 Autor

Juan Andrés Carmena