const db=require('../config/config');
const Turno={};
const { executeQuery}  = require('./executeQuery.js');
const sql = require('mssql');


Turno.create=async (turnos) => {
    const query=`
        INSERT INTO
            turnocajero(
                IdSupervisor,
                IdCajero,
                Turno,
                Estado,
                FechaAsignacion
            )OUTPUT Inserted.Id
        VALUES(@IdSupervisor, @IdCajero, @Turno, @Estado, GETDATE())
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'IdSupervisor', type: sql.Int, value: turnos.IdSupervisor },
            { name: 'IdCajero', type: sql.Int, value: turnos.IdCajero },
            { name: 'Turno', type: sql.Int, value: turnos.Turno },
            { name: 'Estado', type: sql.Int, value: turnos.Estado }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}


Turno.delete=async (id_cajero) => {
    const query=`
        DELETE 
            FROM turnocajero
        WHERE IdCajero=@IdCajero and Estado =2;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'IdCajero', type: sql.Int, value: id_cajero }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}

Turno.enviarATurno=async (id_cajero) => {
    const query=`
        update 
            turnocajero 
        set Estado=1
        WHERE IdCajero=@IdCajero and Estado =2;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'IdCajero', type: sql.Int, value: id_cajero }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}

Turno.enviarABoveda=async (id_cajero,id_turno) => {
    const query=`
        update 
            turnocajero 
        set Estado=2
        WHERE IdCajero=@IdCajero and Id=@Id;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'IdCajero', type: sql.Int, value: id_cajero },
            { name: 'Id', type: sql.Int, value: id_turno }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}



Turno.getAll = async (id) => {
    const query = `
        SELECT 
        CAST(Id AS NVARCHAR) AS Id, 
        CAST(IdSupervisor AS NVARCHAR)AS IdSupervisor, 
        CAST(IdCajero AS NVARCHAR) AS IdCajero, 
        CAST(Turno AS NVARCHAR)AS Turno, 
        CAST(Estado AS NVARCHAR) AS Estado,
        CAST(Via as NVARCHAR) AS Via
        FROM turnocajero
        Where Id=@Id;
    `;

    try {
        const result = await executeQuery(query, [
            { name: 'Id', type: sql.Int, value: id }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}


Turno.findTurnoById =async (id_cajero) => {
    const query = `
        SELECT * FROM turnocajero
        WHERE IdCajero = @IdCajero AND (Estado = 2 or Estado=1);
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'IdCajero', type: sql.Int, value: id_cajero }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}


// Método para crear turnos en lote con SQL Server
Turno.bulkCreate = async (turnos) => {
    const query = `
        INSERT INTO turnocajero (
            IdSupervisor,
            IdCajero,
            Turno,
            Estado,
            FechaAsignacion
        ) 
        VALUES 
        ${turnos.map((_, index) => `(@IdSupervisor${index}, @IdCajero${index}, @Turno${index}, @Estado${index}, GETDATE())`).join(", ")}
    `;

    const params = [];
    turnos.forEach((turno, index) => {
        params.push({ name: `IdSupervisor${index}`, type: sql.Int, value: turno.IdSupervisor });
        params.push({ name: `IdCajero${index}`, type: sql.Int, value: turno.IdCajero });
        params.push({ name: `Turno${index}`, type: sql.Int, value: turno.Turno });
        params.push({ name: `Estado${index}`, type: sql.Int, value: turno.Estado });
    });

    try {
        const result = await executeQuery(query, params);
        console.log(`✅ Se insertaron turnos`);
        return result;
    } catch (error) {
        console.error("❌ Error en bulkCreate:", error);
        throw error;
    }
}

Turno.updateVia=async (id_turnocajero,via) => {
    const query=`
        
        DECLARE @UpdatedIds TABLE (Id INT);

        UPDATE turnocajero
        SET 
            Via = @Via,
            FechaAsignacion = GETDATE()
        OUTPUT INSERTED.Id INTO @UpdatedIds
        WHERE Id = @Id;

        SELECT Id FROM @UpdatedIds;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'Via', type: sql.Int, value: via },
            { name: 'Id', type: sql.Int, value: id_turnocajero }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}

Turno.updateEstado=async (id_turnocajero) => {
    const query=`
        
        UPDATE turnocajero
        SET 
        Estado = 3
        WHERE Id=@Id;
    `;
    try {
        const result = await executeQuery(query, [
            { name: 'Id', type: sql.Int, value: id_turnocajero }
                ]);
        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}


module.exports=Turno;