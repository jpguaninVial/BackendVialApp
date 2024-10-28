use asistencia_vial_db;

CREATE TABLE Roles (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(50) NOT NULL,
    Descripción TEXT
);

CREATE TABLE Paje (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(50) NOT NULL,
    Descripción TEXT
);


CREATE TABLE Usuarios (
    Id INT PRIMARY KEY AUTO_INCREMENT,
	Usuario VARCHAR(100) NOT NULL,
	Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    Telefono VARCHAR(50) NOT NULL,
    Password VARCHAR(100) NOT NULL,
    Imagen  VARCHAR(255),
    IdPeaje INT,
    Fecha_Creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Fecha_Actualizado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (IdRol) REFERENCES Roles(Id)
);

CREATE TABLE UsuarioPeaje (
    Id INT PRIMARY KEY AUTO_INCREMENT, 
    IdUsuario INT,                   
    IdPeaje INT,                  
    FechaAsignacion DATETIME DEFAULT CURRENT_TIMESTAMP, 
    CONSTRAINT FK_UsuarioPeaje_Usuarios FOREIGN KEY (IdUsuario) REFERENCES Usuarios(Id),
    CONSTRAINT FK_UsuarioPeaje_Peaje FOREIGN KEY (IdPeaje) REFERENCES Peaje(Id)
);

ALTER TABLE UsuarioPeaje
ADD CONSTRAINT UQ_UsuarioPeaje UNIQUE (IdUsuario, IdPeaje); 

CREATE TABLE RolUsuario (
    Id INT PRIMARY KEY AUTO_INCREMENT, 
    IdUsuario INT,               
    IdRol INT,                        
    FechaAsignacion DATETIME DEFAULT CURRENT_TIMESTAMP, 
    CONSTRAINT FK_RolUsuario_Usuarios FOREIGN KEY (IdUsuario) REFERENCES Usuarios(Id),
    CONSTRAINT FK_RolUsuario_Roles FOREIGN KEY (IdRol) REFERENCES Roles(Id)
);

ALTER TABLE RolUsuario
ADD CONSTRAINT UQ_RolUsuario UNIQUE (IdUsuario, IdRol);  


CREATE TABLE Vehiculos (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    TipoVehiculo VARCHAR(50) NOT NULL,
    Placa VARCHAR(10) NOT NULL UNIQUE,
    Estado VARCHAR(50) NOT NULL,
    Fecha_Registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Choferes (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    IdUsuario INT,
    FOREIGN KEY (IdUsuario) REFERENCES Usuarios(Id)
);

CREATE TABLE Turnos (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    IdChofer INT,
    IdVehiculo INT,
    Fecha_Turno DATE NOT NULL,
    FOREIGN KEY (IdChofer) REFERENCES Choferes(Id),
    FOREIGN KEY (IdVehiculo) REFERENCES Vehiculos(Id)
);


CREATE TABLE Asistencias (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    IdUsuario INT,
    IdVehiculo INT,
    IdChofer INT,
    MedioAviso VARCHAR(100),
    HoraAviso time,
    HoraArrivo time,
    HoraSalida time,
    HoraTermina time,
    Latitud DECIMAL(10, 8) ,
    Longitud DECIMAL(11, 8) ,
    IdOrientacion INT,
    IdDescripcionAsistencia INT,
    KilometrajeS INT,
    KilometrajeR INT,
    IdAntecedentes INT,
    IdTipoVehiculo INT,
    Fecha_Asistencia TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Ubicacion_Inicial VARCHAR(100),
    Ubicacion_Final VARCHAR(100),
    Placa VARCHAR(10),
    IdMarca INT,
    Color VARCHAR(15),
    Sitaucion VARCHAR(200),
    Estado VARCHAR(200),
    IdLugarTraslado INT,
    Observacion TEXT,
    Duracion TIME,
    FOREIGN KEY (IdVehiculo) REFERENCES Vehiculos(Id),
    FOREIGN KEY (IdChofer) REFERENCES Choferes(Id),
    FOREIGN KEY (IdOrientacion) REFERENCES Orientacion(Id),
    FOREIGN KEY (IdDescripcionAsistencia) REFERENCES DescripcionAsistencia(Id),
	FOREIGN KEY (IdAntecedentes) REFERENCES Antecedentes(Id),
	FOREIGN KEY (IdTipoVehiculo) REFERENCES TipoVehiculo(Id),
	FOREIGN KEY (IdLugarTraslado) REFERENCES LugarTraslado(Id),
	FOREIGN KEY (IdUsuario) REFERENCES Usuarios(Id),
	FOREIGN KEY (IdMarca) REFERENCES MarcaVehiculo(Id)


);

CREATE TABLE MarcaVehiculo (
    Id INT PRIMARY KEY AUTO_INCREMENT,
    Nombre  VARCHAR(100)
);

