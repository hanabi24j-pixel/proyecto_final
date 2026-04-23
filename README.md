# SISENC-BACKEND

## Sistema de Gestión de Encomiendas

**Proyecto Académico - Universidad Privada de Oruro**
**Carrera:** Ingeniería de Sistemas
**Materia:** Modulo II
**Grupo:** 2
**Docente:** Ing.Cesar Vincenty.

---

## Integrantes del Grupo 2

| Nombre | Correo |
|--------|--------|
| Marco Gabriel Enriquez Saavedra | marcogenriquez6@gmail.com |
| Flor Wara Juaniquina Inca | hanabi24j@gmail.com |
| Alexander | alexander@gmail.com |

---

## Descripción del Sistema

SISENC-BACKEND es un sistema backend desarrollado en **NestJS** para la gestión integral de encomiendas. Permite administrar clientes, sucursales, empleados, encomiendas, envíos, seguimientos, entregas, pagos y facturas.

### Características Principales

- ✅ CRUD completo para todos los módulos
- ✅ API RESTful con documentación Swagger
- ✅ Validación de datos con class-validator
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Pruebas unitarias con Jest
- ✅ Base de datos PostgreSQL con TypeORM
- ✅ Sistema de autenticación

---

## Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| NestJS | ^11.1.19 | Framework Backend |
| TypeORM | ^0.3.28 | ORM para PostgreSQL |
| PostgreSQL | 15+ | Base de datos relacional |
| Swagger/OpenAPI | ^11.4.1 | Documentación de API |
| Jest | ^30.3.0 | Pruebas unitarias |
| bcrypt | ^6.0.0 | Encriptación de contraseñas |
| class-validator | ^0.15.1 | Validación de DTOs |

---

## Requisitos Previos

- Node.js (v18 o superior)
- PostgreSQL (v15 o superior)
- npm o yarn

---

## Instalación

### 

```bash
git < >
cd sisenc-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear archivo `.env` en la raíz del proyecto:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=2288
DB_NAME=sisenc
```

### 4. Configurar Base de Datos

#### Opción A: Ejecutar script completo

```bash
# Conectarse a PostgreSQL como administrador
psql -U postgres -f database-modulo.sql
```

#### Opción B: Crear base de datos manualmente

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE sisenc;

# Conectarse a la base de datos
\c sisenc;

# Ejecutar las tablas del archivo database.sql
```

### 5. Ejecutar el proyecto

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

---

## Acceso a la API

### Swagger (Documentación Interactiva)

```
http://localhost:3000/api
```

### Endpoints Principales

| Módulo | Endpoints |
|--------|-----------|
| **Clientes** | POST/GET/PATCH/DELETE /clientes |
| **Sucursales** | POST/GET/PATCH/DELETE /sucursales |
| **Empleados** | POST/GET/PATCH/DELETE /empleados |
| **Encomiendas** | POST/GET/PATCH/DELETE /encomiendas |
| **Envíos** | POST /envios/generar, GET/PATCH /envios/:id |
| **Seguimientos** | GET /envios/:id/seguimientos |
| **Pagos** | POST /pagos/envio/:envioId |
| **Facturas** | POST /facturas/pago/:pagoId |
| **Usuarios** | POST/GET/PATCH/DELETE /usuarios |
| **Auth** | POST /auth/login |

---

## Estructura del Proyecto

```
sisenc-api/
├── src/
│   ├── cliente/          # Módulo de clientes
│   │   ├── entities/
│   │   ├── dtos/
│   │   ├── cliente.service.ts
│   │   └── cliente.controller.ts
│   ├── sucursal/         # Módulo de sucursales
│   ├── empleado/         # Módulo de empleados
│   ├── encomienda/       # Módulo de encomiendas
│   ├── envio/            # Módulo de envíos
│   ├── entrega/          # Módulo de entregas
│   ├── pago/             # Módulo de pagos y facturas
│   ├── usuario/          # Módulo de usuarios y auth
│   ├── seed/             # Datos iniciales
│   ├── main.ts           # Punto de entrada
│   └── app.module.ts     # Módulo principal
├── database.sql          # Script de base de datos
├── .env                  # Variables de entorno
├── package.json
└── tsconfig.json
```

---

## Pruebas Unitarias

### Ejecutar todas las pruebas

```bash
npm test
```

### Ejecutar pruebas con cobertura

```bash
npm run test:cov
```

### Pruebas implementadas

- **ClienteService**: create, findAll, findOne, update, remove
- **EncomiendaService**: create, findAll, findOne, remove
- **EnvioService**: generarEnvio, findAll, findOne, updateEstado, getSeguimientos
- **PagoService**: createPago, findAllPagos, findOnePago, createFactura
- **UsuarioService**: create, findAll, findOne, update, remove, validateCredentials

---

## Despliegue



### Opción 3: VPS (Servidor Propio)

```bash
# En el servidor
sudo apt update
sudo apt install nodejs postgresql nginx

# Clonar y configurar
git clone <repo>
cd sisenc-api
npm install
npm run build

# Configurar PM2 para producción
pm2 start dist/main.js
pm2 save
```

---

## Consulta de Datos de Prueba

### Ver encomiendas con clientes

```sql
SELECT e.codigo, r.nombre AS remitente, d.nombre AS destinatario 
FROM encomienda e
JOIN cliente r ON e.remitente_id = r.id
JOIN cliente d ON e.destinatario_id = d.id;
```

### Ver estados de envíos

```sql
SELECT e.id, en.codigo, es.nombre AS estado
FROM envio e
JOIN encomienda en ON e.encomienda_id = en.id
JOIN estado_envio es ON e.estado_id = es.id;
```

### Ver historial de seguimiento

```sql
SELECT en.codigo, es.nombre, s.ubicacion, s.fecha
FROM seguimiento s
JOIN envio e ON s.envio_id = e.id
JOIN encomienda en ON e.encomienda_id = en.id
JOIN estado_envio es ON s.estado_id = es.id;
```

### Total de ingresos

```sql
SELECT SUM(monto) AS total_ingresos FROM pago;
```

---
