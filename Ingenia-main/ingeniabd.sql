-- =====================================================
-- CREACIÓN DE BASE DE DATOS
-- =====================================================
CREATE DATABASE IF NOT EXISTS Ingenia
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_general_ci;

USE Ingenia;

-- =====================================================
-- TABLA USUARIOS
-- =====================================================
CREATE TABLE Usuarios (
    ID_Usuario INT AUTO_INCREMENT PRIMARY KEY,
    Usuario VARCHAR(100) NOT NULL,
    Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    FechaNacimiento DATE,
    FechaIngreso DATE NOT NULL DEFAULT (CURRENT_DATE),
    Telefono VARCHAR(20) NOT NULL,
    Correo VARCHAR(100) UNIQUE NOT NULL,
    ContrasenaHash VARCHAR(255) NOT NULL,
    Profesion VARCHAR(100),
    Rol ENUM('Administrador', 'Constructor', 'Cliente') DEFAULT 'Constructor'
);

-- =====================================================
-- TABLA PROYECTOS
-- =====================================================
CREATE TABLE Proyectos (
    ID_Proyecto INT AUTO_INCREMENT PRIMARY KEY,
    NombreProyecto VARCHAR(150) NOT NULL,
    FechaInicio DATE NOT NULL,
    FechaSugeridaFin DATE,
    FechaFinalizacion DATE,
    Descripcion TEXT,
    ID_Usuario INT NOT NULL,
    Lugar VARCHAR(150),
    Estado ENUM('Activo', 'Inactivo') NOT NULL DEFAULT 'Activo',
    FOREIGN KEY (ID_Usuario) REFERENCES Usuarios(ID_Usuario)
      ON DELETE CASCADE
);

-- =====================================================
-- TABLA PRESUPUESTOS (RESUMEN POR PROYECTO)
-- =====================================================
CREATE TABLE Presupuestos (
    ID_Presupuesto INT AUTO_INCREMENT PRIMARY KEY,
    ID_Proyecto INT NOT NULL,
    CostoMateriales DECIMAL(18,2) NOT NULL DEFAULT 0,
    CostoManoObra DECIMAL(18,2) NOT NULL DEFAULT 0,
    GastosExtras DECIMAL(18,2) NOT NULL DEFAULT 0,
    FOREIGN KEY (ID_Proyecto) REFERENCES Proyectos(ID_Proyecto)
      ON DELETE CASCADE
);

-- =====================================================
-- TABLA MATERIALES / INVENTARIO
-- =====================================================
CREATE TABLE Materiales (
    ID_Material INT AUTO_INCREMENT PRIMARY KEY,
    ID_Proyecto INT NOT NULL,
    Nombre VARCHAR(255) NOT NULL,
    Cantidad DECIMAL(18,2) NOT NULL CHECK (Cantidad >= 0),
    UnidadMedida VARCHAR(20) NOT NULL,
    PrecioUnitario DECIMAL(18,2) NOT NULL CHECK (PrecioUnitario >= 0),
    PrecioTotal DECIMAL(18,2) GENERATED ALWAYS AS (Cantidad * PrecioUnitario) STORED,
    Fecha DATE NOT NULL DEFAULT (CURRENT_DATE),
    FOREIGN KEY (ID_Proyecto) REFERENCES Proyectos(ID_Proyecto)
      ON DELETE CASCADE
);

-- =====================================================
-- TABLA MANO DE OBRA
-- =====================================================
CREATE TABLE ManoObra (
    ID_ManoObra INT AUTO_INCREMENT PRIMARY KEY,
    ID_Proyecto INT NOT NULL,
    NombreTrabajador VARCHAR(150),
    Rol VARCHAR(100),
    HorasTrabajadas DECIMAL(6,2) CHECK (HorasTrabajadas >= 0),
    CostoHora DECIMAL(10,2) CHECK (CostoHora >= 0),
    CostoTotal DECIMAL(18,2) GENERATED ALWAYS AS (HorasTrabajadas * CostoHora) STORED,
    Fecha DATE NOT NULL DEFAULT (CURRENT_DATE),
    FOREIGN KEY (ID_Proyecto) REFERENCES Proyectos(ID_Proyecto)
      ON DELETE CASCADE
);

-- =====================================================
-- TABLA GASTOS EXTRAORDINARIOS
-- =====================================================
CREATE TABLE Extras (
    ID_Extra INT AUTO_INCREMENT PRIMARY KEY,
    ID_Proyecto INT NOT NULL,
    Descripcion VARCHAR(255) NOT NULL,
    Costo DECIMAL(18,2) NOT NULL CHECK (Costo >= 0),
    Fecha DATE NOT NULL DEFAULT (CURRENT_DATE),
    FOREIGN KEY (ID_Proyecto) REFERENCES Proyectos(ID_Proyecto)
      ON DELETE CASCADE
);

-- =====================================================
-- TABLA ETAPAS / TAREAS DE PROYECTO
-- =====================================================
CREATE TABLE EtapasProyecto (
    ID_Etapa INT AUTO_INCREMENT PRIMARY KEY,
    ID_Proyecto INT NOT NULL,
    NombreEtapa VARCHAR(150) NOT NULL,
    Descripcion TEXT,
    FechaInicio DATE,
    FechaFin DATE,
    Estado ENUM('Pendiente','En Progreso','Completada') DEFAULT 'Pendiente',
    FOREIGN KEY (ID_Proyecto) REFERENCES Proyectos(ID_Proyecto)
      ON DELETE CASCADE
);
