-- Script de creación de base de datos y tablas para Sisenc

-- Crear base de datos
CREATE DATABASE sisenc_db;

-- Conectar a la base de datos
\c sisenc_db;

-- Tabla: estado_envio
CREATE TABLE estado_envio (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: tipo_paquete
CREATE TABLE tipo_paquete (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: usuario
CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'cliente',
    telefono VARCHAR(20),
    direccion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: encomienda
CREATE TABLE encomienda (
    id SERIAL PRIMARY KEY,
    codigo_seguimiento VARCHAR(50) NOT NULL UNIQUE,
    remitente_id INTEGER NOT NULL,
    destinatario_id INTEGER NOT NULL,
    tipo_paquete_id INTEGER NOT NULL,
    estado_envio_id INTEGER NOT NULL,
    peso DECIMAL(10,2),
    dimensiones VARCHAR(50),
    origen VARCHAR(100) NOT NULL,
    destino VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    fecha_envio TIMESTAMP,
    fecha_entrega TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (remitente_id) REFERENCES usuario(id),
    FOREIGN KEY (destinatario_id) REFERENCES usuario(id),
    FOREIGN KEY (tipo_paquete_id) REFERENCES tipo_paquete(id),
    FOREIGN KEY (estado_envio_id) REFERENCES estado_envio(id)
);

-- Tabla: historial_estado
CREATE TABLE historial_estado (
    id SERIAL PRIMARY KEY,
    encomienda_id INTEGER NOT NULL,
    estado_envio_id INTEGER NOT NULL,
    ubicacion VARCHAR(100),
    observaciones TEXT,
    fecha_cambio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (encomienda_id) REFERENCES encomienda(id),
    FOREIGN KEY (estado_envio_id) REFERENCES estado_envio(id)
);

-- Insertar datos iniciales para estado_envio
INSERT INTO estado_envio (nombre, descripcion) VALUES
('Pendiente', 'Encomienda creada, esperando recolección'),
('En tránsito', 'Encomienda en proceso de transporte'),
('Entregado', 'Encomienda entregada al destinatario'),
('Cancelado', 'Encomienda cancelada');

-- Insertar datos iniciales para tipo_paquete
INSERT INTO tipo_paquete (nombre, descripcion) VALUES
('Caja', 'Paquete en formato de caja estándar'),
('Sobre', 'Documentos o materiales planos'),
('Frágil', 'Paquete que requiere cuidado especial'),
('Electrónico', 'Dispositivos o equipos electrónicos');

-- Insertar usuario administrador de ejemplo
INSERT INTO usuario (nombre, email, password, rol, telefono, direccion) VALUES
('Administrador', 'admin@sisenc.com', '$2a$10$xGJ9Q7K5X8H9P0R3T2Y1Z0O9J8I7H6G5F4E3D2C1B0A9Z8Y7X6W5', 'admin', '1234567890', 'Calle Principal 123');

-- Crear índices para mejor rendimiento
CREATE INDEX idx_encomienda_codigo ON encomienda(codigo_seguimiento);
CREATE INDEX idx_encomienda_remitente ON encomienda(remitente_id);
CREATE INDEX idx_encomienda_destinatario ON encomienda(destinatario_id);
CREATE INDEX idx_encomienda_estado ON encomienda(estado_envio_id);
CREATE INDEX idx_historial_encomienda ON historial_estado(encomienda_id);