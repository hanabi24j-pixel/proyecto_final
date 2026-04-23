-- =====================================================
-- SISTEMA DE GESTIÓN DE ENCOMIENDAS - SISENC
-- Script de Base de Datos PostgreSQL
-- Puerto: 5433, Password: 2288
-- =====================================================

\c sisenc

-- =====================================================
-- MÓDULO CLIENTES Y SUCURSALES
-- =====================================================

CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    ci VARCHAR(20) UNIQUE,
    telefono VARCHAR(20),
    email VARCHAR(100),
    direccion TEXT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sucursal (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion TEXT NOT NULL,
    ciudad VARCHAR(100),
    telefono VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contacto_cliente (
    id SERIAL PRIMARY KEY,
    cliente_id INT REFERENCES cliente(id),
    nombre VARCHAR(100),
    telefono VARCHAR(20),
    parentesco VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cliente_sucursal (
    cliente_id INT REFERENCES cliente(id),
    sucursal_id INT REFERENCES sucursal(id),
    PRIMARY KEY (cliente_id, sucursal_id)
);

-- =====================================================
-- MÓDULO CATÁLOGOS
-- =====================================================

CREATE TABLE tipo_paquete (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE estado_envio (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- MÓDULO ADMINISTRACIÓN
-- =====================================================

CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    nombre_usuario VARCHAR(50) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    rol VARCHAR(50),
    estado BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE empleado (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    cargo VARCHAR(100),
    telefono VARCHAR(20),
    sucursal_id INT REFERENCES sucursal(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- MÓDULO ENCOMIENDAS
-- =====================================================

CREATE TABLE encomienda (
    id SERIAL PRIMARY KEY,
    codigo_seguimiento VARCHAR(50) UNIQUE NOT NULL,
    remitente_id INT REFERENCES cliente(id),
    destinatario_id INT REFERENCES cliente(id),
    tipo_paquete_id INT REFERENCES tipo_paquete(id),
    estado_envio_id INT REFERENCES estado_envio(id),
    peso DECIMAL(10,2),
    dimensiones VARCHAR(50),
    origen VARCHAR(100),
    destino VARCHAR(100),
    descripcion TEXT,
    precio DECIMAL(10,2),
    fecha_envio TIMESTAMP,
    fecha_entrega TIMESTAMP,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detalle_encomienda (
    id SERIAL PRIMARY KEY,
    encomienda_id INT REFERENCES encomienda(id),
    tipo_paquete_id INT REFERENCES tipo_paquete(id),
    cantidad INT,
    peso DECIMAL(10,2),
    descripcion TEXT,
    valor_declarado DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE seguro (
    id SERIAL PRIMARY KEY,
    encomienda_id INT UNIQUE REFERENCES encomienda(id),
    tipo_cobertura VARCHAR(50),
    valor_asegurado DECIMAL(10,2),
    prima DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- MÓDULO ENVÍOS
-- =====================================================

CREATE TABLE envio (
    id SERIAL PRIMARY KEY,
    encomienda_id INT UNIQUE REFERENCES encomienda(id),
    sucursal_origen_id INT REFERENCES sucursal(id),
    sucursal_destino_id INT REFERENCES sucursal(id),
    estado_id INT REFERENCES estado_envio(id),
    fecha_envio TIMESTAMP,
    fecha_estimada TIMESTAMP,
    costo DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE seguimiento (
    id SERIAL PRIMARY KEY,
    envio_id INT REFERENCES envio(id),
    estado_id INT REFERENCES estado_envio(id),
    ubicacion TEXT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    observaciones TEXT
);

CREATE TABLE entrega (
    id SERIAL PRIMARY KEY,
    envio_id INT UNIQUE REFERENCES envio(id),
    fecha_entrega TIMESTAMP,
    nombre_recibe VARCHAR(100),
    ci_recibe VARCHAR(20),
    firma TEXT
);

-- =====================================================
-- MÓDULO PAGOS
-- =====================================================

CREATE TABLE pago (
    id SERIAL PRIMARY KEY,
    envio_id INT REFERENCES envio(id),
    monto DECIMAL(10,2),
    metodo_pago VARCHAR(50),
    estado VARCHAR(50) DEFAULT 'Pendiente',
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE factura (
    id SERIAL PRIMARY KEY,
    numero_factura VARCHAR(50) UNIQUE NOT NULL,
    pago_id INT UNIQUE REFERENCES pago(id),
    nit VARCHAR(20),
    razon_social VARCHAR(150),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- DATOS DE PRUEBA - CLIENTES
-- =====================================================

INSERT INTO cliente (nombre, apellido, ci, telefono, email, direccion) VALUES 
('Juan', 'Perez', '123456', '77711111', 'juan@gmail.com', 'La Paz'),
('Maria', 'Lopez', '654321', '77722222', 'maria@gmail.com', 'Cochabamba'),
('Carlos', 'Quispe', '987654', '77733333', 'carlos@gmail.com', 'Oruro');

-- =====================================================
-- DATOS DE PRUEBA - SUCURSALES
-- =====================================================

INSERT INTO sucursal (nombre, direccion, ciudad, telefono) VALUES 
('Sucursal Central', 'Av. Siempre Viva', 'La Paz', '2221111'),
('Sucursal Norte', 'Zona Norte', 'Cochabamba', '3332222'),
('Sucursal Sur', 'Zona Sur', 'Santa Cruz', '4443333');

-- =====================================================
-- DATOS DE PRUEBA - TIPOS DE PAQUETE
-- =====================================================

INSERT INTO tipo_paquete (nombre, descripcion) VALUES 
('Caja', 'Caja de carton'),
('Sobre', 'Documentos'),
('Paquete', 'Paquete general');

-- =====================================================
-- DATOS DE PRUEBA - ESTADOS DE ENVÍO
-- =====================================================

INSERT INTO estado_envio (nombre) VALUES 
('Registrado'),
('En transito'),
('Entregado');

-- =====================================================
-- DATOS DE PRUEBA - ENCOMIENDAS
-- =====================================================

INSERT INTO encomienda (codigo_seguimiento, remitente_id, destinatario_id, tipo_paquete_id, estado_envio_id, peso, dimensiones, origen, destino, descripcion, precio) VALUES 
('ENC001', 1, 2, 1, 1, 5.5, '30x20x10', 'La Paz', 'Cochabamba', 'Ropa', 50),
('ENC002', 2, 3, 2, 1, 1.0, '20x15x2', 'Cochabamba', 'Santa Cruz', 'Documentos', 30),
('ENC003', 3, 1, 3, 1, 3.0, '25x20x15', 'Santa Cruz', 'La Paz', 'Electronicos', 70);

-- =====================================================
-- DATOS DE PRUEBA - SEGURO
-- =====================================================

INSERT INTO seguro (encomienda_id, tipo_cobertura, valor_asegurado, prima) VALUES 
(1, 'Basico', 200, 20),
(3, 'Completo', 500, 50);

-- =====================================================
-- DATOS DE PRUEBA - ENVÍOS
-- =====================================================

INSERT INTO envio (encomienda_id, sucursal_origen_id, sucursal_destino_id, estado_id, costo) VALUES 
(1, 1, 2, 2, 50),
(2, 2, 3, 1, 30),
(3, 1, 3, 3, 70);

-- =====================================================
-- DATOS DE PRUEBA - SEGUIMIENTO
-- =====================================================

INSERT INTO seguimiento (envio_id, estado_id, ubicacion, observaciones) VALUES 
(1, 1, 'La Paz', 'Recepcion'),
(1, 2, 'En camino', 'Transporte terrestre'),
(3, 3, 'Santa Cruz', 'Entregado correctamente');

-- =====================================================
-- DATOS DE PRUEBA - ENTREGA
-- =====================================================

INSERT INTO entrega (envio_id, fecha_entrega, nombre_recibe, ci_recibe, firma) VALUES 
(3, NOW(), 'Juan Perez', '123456', 'FirmaDigital');

-- =====================================================
-- DATOS DE PRUEBA - USUARIOS
-- =====================================================

INSERT INTO usuario (nombre_usuario, password, rol) VALUES 
('admin', '123', 'admin'),
('operador1', '123', 'operador');

-- =====================================================
-- DATOS DE PRUEBA - EMPLEADOS
-- =====================================================

INSERT INTO empleado (nombre, apellido, cargo, telefono, sucursal_id) VALUES 
('Luis', 'Gomez', 'Cajero', '77788888', 1),
('Ana', 'Martinez', 'Operador', '77799999', 2);

-- =====================================================
-- DATOS DE PRUEBA - PAGOS
-- =====================================================

INSERT INTO pago (envio_id, monto, metodo_pago, estado) VALUES 
(1, 50, 'Efectivo', 'Pagado'),
(2, 30, 'QR', 'Pagado'),
(3, 70, 'Tarjeta', 'Pagado');

-- =====================================================
-- DATOS DE PRUEBA - FACTURAS
-- =====================================================

INSERT INTO factura (pago_id, numero_factura, nit, razon_social) VALUES 
(1, 'F001', '1234567', 'Juan Perez'),
(3, 'F002', '7654321', 'Carlos Quispe');

-- =====================================================
-- CONSULTAS DE DEMOSTRACIÓN
-- =====================================================

SELECT e.codigo_seguimiento, r.nombre AS remitente, d.nombre AS destinatario 
FROM encomienda e
JOIN cliente r ON e.remitente_id = r.id
JOIN cliente d ON e.destinatario_id = d.id;

SELECT env.id, enc.codigo_seguimiento, est.nombre AS estado
FROM envio env
JOIN encomienda enc ON env.encomienda_id = enc.id
JOIN estado_envio est ON env.estado_id = est.id;

SELECT enc.codigo_seguimiento, est.nombre, s.ubicacion, s.fecha
FROM seguimiento s
JOIN envio e ON s.envio_id = e.id
JOIN encomienda enc ON e.encomienda_id = enc.id
JOIN estado_envio est ON s.estado_id = est.id;

SELECT SUM(monto) AS total_ingresos FROM pago;

SELECT c.nombre, COUNT(e.id) AS total
FROM cliente c
JOIN encomienda e ON c.id = e.remitente_id
GROUP BY c.nombre
ORDER BY total DESC;