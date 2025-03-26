const sql = require('mssql');
const { executeQuery}  = require('./executeQuery.js');

const Boveda={};


Boveda.getAll = async (id_peaje) => {
    const query = `
        SELECT 
            CAST(Id AS NVARCHAR) AS Id, 
            CAST(Fecha AS NVARCHAR) AS Fecha,
            CAST(EsActual AS NVARCHAR) AS EsActual,
            CAST(Moneda_001 AS NVARCHAR) AS Moneda_001,
            CAST(Moneda_005 AS NVARCHAR) AS Moneda_005,
            CAST(Moneda_01 AS NVARCHAR) AS Moneda_01,
            CAST(Moneda_025 AS NVARCHAR) AS Moneda_025,
            CAST(Moneda_05 AS NVARCHAR) AS Moneda_05,
            CAST(Moneda_1 AS NVARCHAR) AS Moneda_1,
            CAST(Billete_1 AS NVARCHAR) AS Billete_1,
            CAST(Billete_2 AS NVARCHAR) AS Billete_2,
            CAST(Billete_5 AS NVARCHAR) AS Billete_5,
            CAST(Billete_10 AS NVARCHAR) AS Billete_10,
            CAST(Billete_20 AS NVARCHAR) AS Billete_20,
            CAST(Total AS NVARCHAR) AS Total
        FROM boveda
        WHERE EsActual = 1 AND IdPeaje = @id_peaje
    `;

    try {
        const result = await executeQuery(query, [{ name: 'id_peaje', type: sql.Int, value: id_peaje }]);
        return result|| null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
    
}

Boveda.updateDeposito = async (id_peaje) => {
    const query = `
        UPDATE boveda
            SET EsActual = 2
            WHERE EsActual = 3 AND IdPeaje = @id_peaje;
    `;

    
    try {
        const result = await executeQuery(query, [{ name: 'id_peaje', type: sql.Int, value: id_peaje }]);
        return result|| null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }
}

Boveda.crearBoveda = async (id_peaje) => {
    const query = `
        INSERT INTO boveda (
            Moneda_001, Moneda_005, Moneda_01, Moneda_025, Moneda_05, Moneda_1,
            Billete_1, Billete_2, Billete_5, Billete_10, Billete_20,
            EsActual, Fecha, IdPeaje
        ) 
        OUTPUT Inserted.Id
        VALUES (
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            3, GETDATE(), @IdPeaje
        );
    `;

    try {
        const result = await executeQuery(query, [
            { name: 'IdPeaje', type: sql.Int, value: id_peaje }
        ]);

        return result|| null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al crear la bóveda:', error);
        throw error;
    }
}


Boveda.getSecreBoveda = async (id_peaje) => {
    const query = `
        select 
        CAST(Id AS NVARCHAR) AS Id, 
            CAST(Fecha AS NVARCHAR) AS Fecha,
            CAST(EsActual AS NVARCHAR) AS EsActual,
            CAST(Moneda_001 AS NVARCHAR) AS Moneda_001,
            CAST(Moneda_005 AS NVARCHAR) AS Moneda_005,
            CAST(Moneda_01 AS NVARCHAR) AS Moneda_01,
            CAST(Moneda_025 AS NVARCHAR) AS Moneda_025,
            CAST(Moneda_05 AS NVARCHAR) AS Moneda_05,
            CAST(Moneda_1 AS NVARCHAR) AS Moneda_1,
            CAST(Billete_1 AS NVARCHAR) AS Billete_1,
            CAST(Billete_2 AS NVARCHAR) AS Billete_2,
            CAST(Billete_5 AS NVARCHAR) AS Billete_5,
            CAST(Billete_10 AS NVARCHAR) AS Billete_10,
            CAST(Billete_20 AS NVARCHAR) AS Billete_20,
            CAST(Total AS NVARCHAR) AS Total
        from boveda
            where EsActual=3 and IdPeaje=@id_peaje

        `;

    try {
        const result = await executeQuery(query, [{ name: 'id_peaje', type: sql.Int, value: id_peaje }]);

        return result || null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al obtener la bóveda:', error);
        throw error;
    }

}




Boveda.modificarBoveda= async (boveda) =>{

    const query=`
        UPDATE
            boveda
        SET
            Billete_20 =@Billete_20,
            Billete_10 =@Billete_10,
            Billete_5 =@Billete_5,
            Billete_2 =@Billete_2,
            Billete_1 =@Billete_1,
            Moneda_1 =@Moneda_1,
            Moneda_05 =@Moneda_05,
            Moneda_025 =@Moneda_025,
            Moneda_01 =@Moneda_01,
            Moneda_005 =@Moneda_005,
            Moneda_001 =@Moneda_001,
            Observacion =@Observacion,
            Fecha = GETDATE()
            

        WHERE
            EsActual = 1 and IdPeaje = @id_peaje;
    `;

    
    try {
        const result = await executeQuery(query, [
            { name: 'Billete_20', type: sql.Int, value: boveda.Billete_20 },
            { name: 'Billete_10', type: sql.Int, value: boveda.Billete_10 },
            { name: 'Billete_5', type: sql.Int, value: boveda.Billete_5 },
            { name: 'Billete_2', type: sql.Int, value: boveda.Billete_2 },
            { name: 'Billete_1', type: sql.Int, value: boveda.Billete_1 },
            { name: 'Moneda_1', type: sql.Int, value: boveda.Moneda_1 },
            { name: 'Moneda_05', type: sql.Int, value: boveda.Moneda_05 },
            { name: 'Moneda_025', type: sql.Int, value: boveda.Moneda_025 },
            { name: 'Moneda_01', type: sql.Int, value: boveda.Moneda_01 },
            { name: 'Moneda_005', type: sql.Int, value: boveda.Moneda_005 },
            { name: 'Moneda_001', type: sql.Int, value: boveda.Moneda_001 },
            { name: 'Observacion', type: sql.Int, value: boveda.Observacion },
            { name: 'id_peaje', type: sql.Int, value: boveda.IdPeaje }
        ]);
        return result|| null; // Retorna el ID insertado o null si falla
    } catch (error) {
        console.error('❌ ERROR al modificar la bóveda:', error);
        throw error;
    }
}

module.exports=Boveda;