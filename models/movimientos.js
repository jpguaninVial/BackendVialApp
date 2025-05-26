const db=require('../config/config');
const Movimientos={};
const { executeQuery}  = require('./executeQuery.js');
const sql = require('mssql');


Movimientos.create = async (movimientos) => {
    const query = `
        DECLARE @InsertedMovimientos TABLE (Id INT);

        INSERT INTO movimientos (
            Turno, IdTurno, IdSupervisor, IdCajero, IdTipoMovimiento, IdPeaje, Via, Fecha, ParteTrabajo, 
            Recibe_1c, Recibe_5c, Recibe_10c, Recibe_25c, Recibe_50c, Recibe_1d, Recibe_1db, 
            Recibe_2d, Recibe_5d, Recibe_10d, Recibe_20d, Entrega_1c, Entrega_5c, Entrega_10c, 
            Entrega_25c, Entrega_50c, Entrega_1d, Entrega_1db, Entrega_5d, Entrega_10d, Entrega_20d
        ) OUTPUT INSERTED.Id INTO @InsertedMovimientos
        VALUES (
            @Turno, @IdTurno, @IdSupervisor, @IdCajero, @IdTipoMovimiento, @IdPeaje, @Via, GETDATE(),@ParteTrabajo,
            @Recibe_1c, @Recibe_5c, @Recibe_10c, @Recibe_25c, @Recibe_50c, @Recibe_1d, @Recibe_1db,
            @Recibe_2d, @Recibe_5d, @Recibe_10d, @Recibe_20d, @Entrega_1c, @Entrega_5c, @Entrega_10c,
            @Entrega_25c, @Entrega_50c, @Entrega_1d, @Entrega_1db, @Entrega_5d, @Entrega_10d, @Entrega_20d
        );

        SELECT Id FROM @InsertedMovimientos;
    `;

    const params = [
        { name: 'Turno', type: sql.Int, value: movimientos.Turno },
        { name: 'IdTurno', type: sql.Int, value: movimientos.IdTurno },
        { name: 'IdSupervisor', type: sql.Int, value: movimientos.IdSupervisor },
        { name: 'IdCajero', type: sql.Int, value: movimientos.IdCajero },
        { name: 'IdTipoMovimiento', type: sql.Int, value: movimientos.IdTipoMovimiento },
        { name: 'IdPeaje', type: sql.Int, value: movimientos.IdPeaje },
        { name: 'Via', type: sql.NVarChar, value: movimientos.Via },
        { name: 'ParteTrabajo', type: sql.NVarChar, value: movimientos.ParteTrabajo },
        { name: 'Recibe_1c', type: sql.Int, value: movimientos.Recibe_1c },
        { name: 'Recibe_5c', type: sql.Int, value: movimientos.Recibe_5c },
        { name: 'Recibe_10c', type: sql.Int, value: movimientos.Recibe_10c },
        { name: 'Recibe_25c', type: sql.Int, value: movimientos.Recibe_25c },
        { name: 'Recibe_50c', type: sql.Int, value: movimientos.Recibe_50c },
        { name: 'Recibe_1d', type: sql.Int, value: movimientos.Recibe_1d },
        { name: 'Recibe_1db', type: sql.Int, value: movimientos.Recibe_1db },
        { name: 'Recibe_2d', type: sql.Int, value: movimientos.Recibe_2d },
        { name: 'Recibe_5d', type: sql.Int, value: movimientos.Recibe_5d },
        { name: 'Recibe_10d', type: sql.Int, value: movimientos.Recibe_10d },
        { name: 'Recibe_20d', type: sql.Int, value: movimientos.Recibe_20d },
        { name: 'Entrega_1c', type: sql.Int, value: movimientos.Entrega_1c },
        { name: 'Entrega_5c', type: sql.Int, value: movimientos.Entrega_5c },
        { name: 'Entrega_10c', type: sql.Int, value: movimientos.Entrega_10c },
        { name: 'Entrega_25c', type: sql.Int, value: movimientos.Entrega_25c },
        { name: 'Entrega_50c', type: sql.Int, value: movimientos.Entrega_50c },
        { name: 'Entrega_1d', type: sql.Int, value: movimientos.Entrega_1d },
        { name: 'Entrega_1db', type: sql.Int, value: movimientos.Entrega_1db },
        { name: 'Entrega_5d', type: sql.Int, value: movimientos.Entrega_5d },
        { name: 'Entrega_10d', type: sql.Int, value: movimientos.Entrega_10d },
        { name: 'Entrega_20d', type: sql.Int, value: movimientos.Entrega_20d }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en createMovimiento:', error);
        throw error;
    }
};

Movimientos.getApertura = async (id_turno) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c
             
            
        FROM
            movimientos AS m
        WHERE
            m.IdTipoMovimiento = 1 and m.IdTurno=@IdTurno;
          
    
    `;
   
    const params = [
        { name: 'IdTurno', type: sql.Int, value: id_turno }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getFaltante =  async (id_turno) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.ParteTrabajo AS NVARCHAR) AS ParteTrabajo
		
        FROM
            movimientos AS m
        WHERE
            m.IdTipoMovimiento = 4 and m.IdTurno=@IdTurno;
          
    
    `;
    const params = [
        { name: 'IdTurno', type: sql.Int, value: id_turno }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}


Movimientos.updateApertura = async (movimiento)=> {

    const query=`
    
    UPDATE
        movimientos
    SET

        Entrega_20d=@Entrega_20d,
        Entrega_10d=@Entrega_10d,
        Entrega_5d= @Entrega_5d,
        Entrega_1d =@Entrega_1d,
        Entrega_50c= @Entrega_50c,
        Entrega_25c=@Entrega_25c,
        Entrega_10c=@Entrega_10c,
        Entrega_5c =@Entrega_5c,
        Entrega_1c= @Entrega_1c,
        
        Recibe_20d=@Recibe_20d,
        Recibe_10d=@Recibe_10d,
        Recibe_5d= @Recibe_5d,
        Recibe_1d =@Recibe_1d,
        Recibe_50c= @Recibe_50c,
        Recibe_25c=@Recibe_25c,
        Recibe_10c=@Recibe_10c,
        Recibe_5c =@Recibe_5c,
        Recibe_1c= @Recibe_1c,
        Fecha=GETDATE()

    WHERE
        Id = @Id

    `;
    const params = [
        { name: 'Recibe_20d', type: sql.Int, value: movimiento.Recibe_20d },
        { name: 'Recibe_10d', type: sql.Int, value: movimiento.Recibe_10d },
        { name: 'Recibe_5d', type: sql.Int, value: movimiento.Recibe_5d },
        { name: 'Recibe_1d', type: sql.Int, value: movimiento.Recibe_1d },
        { name: 'Recibe_50c', type: sql.Int, value: movimiento.Recibe_50c },
        { name: 'Recibe_25c', type: sql.Int, value: movimiento.Recibe_25c },
        { name: 'Recibe_10c', type: sql.Int, value: movimiento.Recibe_10c },
        { name: 'Recibe_5c', type: sql.Int, value: movimiento.Recibe_5c },
        { name: 'Recibe_1c', type: sql.Int, value: movimiento.Recibe_1c },

        { name: 'Entrega_20d', type: sql.Int, value: movimiento.Entrega_20d },
        { name: 'Entrega_10d', type: sql.Int, value: movimiento.Entrega_10d },
        { name: 'Entrega_5d', type: sql.Int, value: movimiento.Entrega_5d },
        { name: 'Entrega_1d', type: sql.Int, value: movimiento.Entrega_1d },
        { name: 'Entrega_50c', type: sql.Int, value: movimiento.Entrega_50c },
        { name: 'Entrega_25c', type: sql.Int, value: movimiento.Entrega_25c },
        { name: 'Entrega_10c', type: sql.Int, value: movimiento.Entrega_10c },
        { name: 'Entrega_5c', type: sql.Int, value: movimiento.Entrega_5c },
        { name: 'Entrega_1c', type: sql.Int, value: movimiento.Entrega_1c },

        { name: 'Id', type: sql.Int, value: movimiento.Id }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}


Movimientos.getTipoMovimiento = async () => {
    const query = `
        SELECT 
            CAST(Id AS NVARCHAR) AS IdTipoMovimiento, 
            Nombre AS NombreMovimiento
         FROM 
            tipomovimiento
   
    `;
    try {
        const result = await executeQuery(query);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }
}

Movimientos.findByTipoMovimiento = async (id_tipomovimiento,id_peaje) => {

    const query=`
    
        SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Via AS NVARCHAR) AS Via,
			CAST(m.IdPeaje AS NVARCHAR) AS IdPeaje,
            CAST(m.IdTurno AS NVARCHAR) AS IdTurno,
            tm.Nombre as NombreMovimiento,
            CONCAT(us.Nombre, ' ', us.Apellido) AS NombreSupervisor,
            CONCAT(uc.Nombre, ' ', uc.Apellido) AS NombreCajero,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_1db AS NVARCHAR) AS Recibe_1db,
            CAST(m.Recibe_2d AS NVARCHAR) AS Recibe_2d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d
             
        FROM
            movimientos AS m
		inner join
			tipomovimiento as tm on tm.Id = m.IdTipoMovimiento
		inner JOIN 
			usuarios us ON m.IdSupervisor = us.Id
		inner JOIN 
			usuarios uc ON m.IdCajero = uc.Id
        WHERE
            m.IdTipoMovimiento = @IdTipoMovimiento and m.IdPeaje=@IdPeaje

        order by m.Fecha desc;
          
    
    `;
    const params = [
        { name: 'IdTipoMovimiento', type: sql.Int, value: id_tipomovimiento },
        { name: 'IdPeaje', type: sql.Int, value: id_peaje }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getAperturac:', error);
        throw error;
    }

}

Movimientos.findByDateTipoMovimiento = async (fecha_inicio,fecha_fin,id_tipomovimiento,id_peaje) => {

    const query=`
    
        SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Via AS NVARCHAR) AS Via,
			CAST(m.IdPeaje AS NVARCHAR) AS IdPeaje,
            CAST(m.IdTurno AS NVARCHAR) AS IdTurno,
            CAST(m.Turno AS NVARCHAR) AS Turno,
            tm.Nombre as NombreMovimiento,
            CONCAT(us.Nombre, ' ', us.Apellido) AS NombreSupervisor,
            CONCAT(uc.Nombre, ' ', uc.Apellido) AS NombreCajero,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_1db AS NVARCHAR) AS Recibe_1db,
            CAST(m.Recibe_2d AS NVARCHAR) AS Recibe_2d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d
             
        FROM
            movimientos AS m
		inner join
			tipomovimiento as tm on tm.Id = m.IdTipoMovimiento
		inner JOIN 
			usuarios us ON m.IdSupervisor = us.Id
		inner JOIN 
			usuarios uc ON m.IdCajero = uc.Id
        WHERE
            m.IdTipoMovimiento = @IdTipoMovimiento and m.IdPeaje=@IdPeaje and Fecha between @fecha_inicio and @fecha_fin

        order by m.Fecha desc;
          
    
    `;
    const params = [
        { name: 'IdTipoMovimiento', type: sql.Int, value: id_tipomovimiento },
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getAperturas:', error);
        throw error;
    }
}


Movimientos.findByTurno = async (id_turno) => {

    const query=`
    
        SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Via AS NVARCHAR) AS Via,
			CAST(m.IdPeaje AS NVARCHAR) AS IdPeaje,
            CAST(m.IdTurno AS NVARCHAR) AS IdTurno,
            CAST(m.Turno AS NVARCHAR) AS Turno,
            tm.Nombre as NombreMovimiento,
            CONCAT(us.Nombre, ' ', us.Apellido) AS NombreSupervisor,
            CONCAT(uc.Nombre, ' ', uc.Apellido) AS NombreCajero,
            uc.Firma as FirmaCajero,
            us.Firma as FirmaSupervisor,
            CAST(m.Estado AS NVARCHAR) AS Estado,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_1db AS NVARCHAR) AS Recibe_1db,
            CAST(m.Recibe_2d AS NVARCHAR) AS Recibe_2d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d,
            CAST(m.ParteTrabajo AS NVARCHAR) AS ParteTrabajo,
            CAST(m.Anulaciones AS NVARCHAR) AS Anulaciones,
            CAST(m.ValorAnulaciones AS NVARCHAR) AS ValorAnulaciones,
            CAST(m.Simulaciones AS NVARCHAR) AS Simulaciones,
            CAST(m.ValorSimulaciones AS NVARCHAR) AS ValorSimulaciones,
            CAST(m.Sobrante AS NVARCHAR) AS Sobrante
             
        FROM
            movimientos AS m
		inner join
			tipomovimiento as tm on tm.Id = m.IdTipoMovimiento
		inner JOIN 
			usuarios us ON m.IdSupervisor = us.Id
		inner JOIN 
			usuarios uc ON m.IdCajero = uc.Id
        WHERE
             m.IdTurno=@IdTurno

        order by m.Fecha desc;
          
    
    `;
    const params = [
        { name: 'IdTurno', type: sql.Int, value: id_turno }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getRetirosParciales = async (id_turno) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Via AS NVARCHAR) AS Via,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d
            
        FROM
            movimientos AS m
        WHERE
            m.IdTipoMovimiento = 2 and m.IdTurno=@IdTurno;
          
    
    `;
    const params = [
        { name: 'IdTurno', type: sql.Int, value: id_turno }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getRetirosParcialesByDate = async (id_peaje,fecha_inicio,fecha_fin) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Via AS NVARCHAR) AS Via,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d
            
        FROM
            movimientos AS m
        WHERE
            m.IdTipoMovimiento = 2 and m.IdPeaje=@IdPeaje and Fecha between @fecha_inicio and @fecha_fin;

          
    
    `;
    const params = [
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getAperturasByDate = async (id_peaje,fecha_inicio,fecha_fin) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Via AS NVARCHAR) AS Via,
            CONCAT(u.Nombre, ' ', u.Apellido) AS NombreSupervisor,
            u.Firma as FirmaSupervisor,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d
            
            
        FROM
            movimientos AS m
        INNER JOIN
            usuarios AS u ON m.IdSupervisor = u.Id
        INNER JOIN
            rolusuario AS ru ON u.Id = ru.IdUsuario
        WHERE
            m.IdTipoMovimiento = 1 
            AND m.IdPeaje = @IdPeaje
            AND m.Fecha BETWEEN @fecha_inicio AND @fecha_fin
            AND ru.IdRol != 4; 
          
    
    `;
    const params = [
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {


        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getLiquidacionesByDate = async (id_peaje,fecha_inicio,fecha_fin) => {

    const query=`
    
        SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Via AS NVARCHAR) AS Via,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,

            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d
        FROM
            movimientos AS m
        INNER JOIN
            usuarios AS u ON m.IdCajero = u.Id
        INNER JOIN
            rolusuario AS ru ON u.Id = ru.IdUsuario
        WHERE
            (m.IdTipoMovimiento = 4 or m.IdTipoMovimiento=6)
            AND m.IdPeaje = @IdPeaje
            AND m.Fecha BETWEEN @fecha_inicio AND @fecha_fin
            AND ru.IdRol != 4; 
          
    
    `;
    const params = [
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}

Movimientos.getFortiusByDate = async (id_peaje,fecha_inicio,fecha_fin) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
             CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Via AS NVARCHAR) AS Via,
            CONCAT(us.Nombre, ' ', us.Apellido) AS NombreSupervisor,  
            CAST(m.Turno AS NVARCHAR) AS Turno,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d,

            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d
  FROM
            movimientos AS m
            inner JOIN 
			usuarios us ON m.IdSupervisor = us.Id
        WHERE
            m.IdTipoMovimiento = 5 and m.IdPeaje=@IdPeaje and Fecha between @fecha_inicio and @fecha_fin;

          
    
    `;
    const params = [
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}




Movimientos.updateLiquidacion = async (movimiento)=> {

    const query=`
    
    UPDATE
        movimientos
    SET
        IdSupervisor=@IdSupervisor,
        ParteTrabajo =@ParteTrabajo,
        Anulaciones = @Anulaciones,
        ValorAnulaciones=@ValorAnulaciones,
        Simulaciones=@Simulaciones,
        ValorSimulaciones=@ValorSimulaciones,
        Sobrante=@Sobrante
    WHERE
        Id = @Id

    `;
    const params = [
        { name: 'IdSupervisor', type: sql.BigInt, value: movimiento.IdSupervisor },
        { name: 'ParteTrabajo', type: sql.BigInt, value: movimiento.ParteTrabajo },
        { name: 'Anulaciones', type: sql.Int, value: movimiento.Anulaciones  },
        { name: 'ValorAnulaciones', type: sql.Float, value: movimiento.ValorAnulaciones  },
        { name: 'Simulaciones', type: sql.Int, value: movimiento.Simulaciones  },
        { name: 'ValorSimulaciones', type: sql.Float, value: movimiento.ValorSimulaciones  },
        { name: 'Sobrante', type: sql.Float, value: movimiento.Sobrante  },
        { name: 'Id', type: sql.Int, value: movimiento.Id  }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en updateLiquidacion:', error);
        throw error;
    }
}

Movimientos.updateEstadoMovimiento = async (movimiento)=> {

    const query=`
    
    UPDATE
        movimientos
    SET
        Estado=@Estado,
        IdSupervisor=@IdSupervisor


    WHERE
        Id = @Id

    `;
    const params = [
        { name: 'IdSupervisor', type: sql.Int, value: movimiento.IdSupervisor },
        { name: 'Estado', type: sql.Int, value: movimiento.Estado },
        { name: 'Id', type: sql.Int, value: movimiento.Id  }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en updateLiquidacion:', error);
        throw error;
    }
}

Movimientos.updateLiquidacionTurno = async (movimiento)=> {

    const query=`
    
    UPDATE
        movimientos
    SET
        IdSupervisor=@IdSupervisor,
        ParteTrabajo=@ParteTrabajo,
        Fecha=GETDATE(),

        Entrega_20d=@Entrega_20d,
        Entrega_10d=@Entrega_10d,
        Entrega_5d= @Entrega_5d,
        Entrega_1d =@Entrega_1d,
        Entrega_50c= @Entrega_50c,
        Entrega_25c=@Entrega_25c,
        Entrega_10c=@Entrega_10c,
        Entrega_5c =@Entrega_5c,
        Entrega_1c= @Entrega_1c,
        
        Recibe_20d=@Recibe_20d,
        Recibe_10d=@Recibe_10d,
        Recibe_5d= @Recibe_5d,
        Recibe_1d =@Recibe_1d,
        Recibe_50c= @Recibe_50c,
        Recibe_25c=@Recibe_25c,
        Recibe_10c=@Recibe_10c,
        Recibe_5c =@Recibe_5c,
        Recibe_1c= @Recibe_1c,


        Anulaciones = @Anulaciones,
        ValorAnulaciones=@ValorAnulaciones,
        Simulaciones=@Simulaciones,
        ValorSimulaciones=@ValorSimulaciones,
        Sobrante=@Sobrante

    WHERE
        Id = @Id

    `;
    const params = [
        { name: 'IdSupervisor', type: sql.BigInt, value: movimiento.IdSupervisor },
        { name: 'ParteTrabajo', type: sql.BigInt, value: movimiento.ParteTrabajo },
        

        { name: 'Entrega_20d', type: sql.Int, value: movimiento.Entrega_20d },
        { name: 'Entrega_10d', type: sql.Int, value: movimiento.Entrega_10d },
        { name: 'Entrega_5d', type: sql.Int, value: movimiento.Entrega_5d },
        { name: 'Entrega_1d', type: sql.Int, value: movimiento.Entrega_1d },
        { name: 'Entrega_50c', type: sql.Int, value: movimiento.Entrega_50c },
        { name: 'Entrega_25c', type: sql.Int, value: movimiento.Entrega_25c },
        { name: 'Entrega_10c', type: sql.Int, value: movimiento.Entrega_10c },
        { name: 'Entrega_5c', type: sql.Int, value: movimiento.Entrega_5c },
        { name: 'Entrega_1c', type: sql.Int, value: movimiento.Entrega_1c },

        { name: 'Recibe_20d', type: sql.Int, value: movimiento.Recibe_20d },
        { name: 'Recibe_10d', type: sql.Int, value: movimiento.Recibe_10d },
        { name: 'Recibe_5d', type: sql.Int, value: movimiento.Recibe_5d },
        { name: 'Recibe_1d', type: sql.Int, value: movimiento.Recibe_1d },
        { name: 'Recibe_50c', type: sql.Int, value: movimiento.Recibe_50c },
        { name: 'Recibe_25c', type: sql.Int, value: movimiento.Recibe_25c },
        { name: 'Recibe_10c', type: sql.Int, value: movimiento.Recibe_10c },
        { name: 'Recibe_5c', type: sql.Int, value: movimiento.Recibe_5c },
        { name: 'Recibe_1c', type: sql.Int, value: movimiento.Recibe_1c },

        { name: 'Anulaciones', type: sql.Int, value: movimiento.Anulaciones  },
        { name: 'ValorAnulaciones', type: sql.Float, value: movimiento.ValorAnulaciones  },
        { name: 'Simulaciones', type: sql.Int, value: movimiento.Simulaciones  },
        { name: 'ValorSimulaciones', type: sql.Float, value: movimiento.ValorSimulaciones  },
        { name: 'Sobrante', type: sql.Float, value: movimiento.Sobrante  },
        { name: 'Id', type: sql.Int, value: movimiento.Id  }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }
}

Movimientos.getMovimientosReporteRetiros = async (id_peaje,fecha_inicio,fecha_fin) => {

    const query=`
    
            SELECT
            CAST(m.Id AS NVARCHAR) AS Id,
            CAST(m.IdCajero AS NVARCHAR) AS IdCajero,
            CAST(m.Turno AS NVARCHAR) as Turno,
            CAST(m.IdTipoMovimiento AS NVARCHAR) AS IdTipoMovimiento,
			CAST(m.IdPeaje AS NVARCHAR) AS IdPeaje,
            tm.Nombre as NombreMovimiento,
            CONCAT(us.Nombre, ' ', us.Apellido) AS NombreSupervisor,
            CONCAT(uc.Nombre, ' ', uc.Apellido) AS NombreCajero,
            us.Firma as FirmaSupervisor,
            CAST(m.Fecha AS NVARCHAR) AS Fecha,
            CAST(m.Recibe_1c AS NVARCHAR) AS Recibe_1c,
            CAST(m.Recibe_5c AS NVARCHAR) AS Recibe_5c,
            CAST(m.Recibe_10c AS NVARCHAR) AS Recibe_10c,
            CAST(m.Recibe_25c AS NVARCHAR) AS Recibe_25c,
            CAST(m.Recibe_50c AS NVARCHAR) AS Recibe_50c,
            CAST(m.Recibe_1d AS NVARCHAR) AS Recibe_1d,
            CAST(m.Recibe_1db AS NVARCHAR) AS Recibe_1db,
            CAST(m.Recibe_2d AS NVARCHAR) AS Recibe_2d,
            CAST(m.Recibe_5d AS NVARCHAR) AS Recibe_5d,
            CAST(m.Recibe_10d AS NVARCHAR) AS Recibe_10d,
            CAST(m.Recibe_20d AS NVARCHAR) AS Recibe_20d,
            CAST(m.Entrega_1c AS NVARCHAR) AS Entrega_1c,
            CAST(m.Entrega_5c AS NVARCHAR) AS Entrega_5c,
            CAST(m.Entrega_10c AS NVARCHAR) AS Entrega_10c,
            CAST(m.Entrega_25c AS NVARCHAR) AS Entrega_25c,
            CAST(m.Entrega_50c AS NVARCHAR) AS Entrega_50c,
            CAST(m.Entrega_1d AS NVARCHAR) AS Entrega_1d,
            CAST(m.Entrega_5d AS NVARCHAR) AS Entrega_5d,
            CAST(m.Entrega_10d AS NVARCHAR) AS Entrega_10d,
            CAST(m.Entrega_20d AS NVARCHAR) AS Entrega_20d,
            CAST(m.ParteTrabajo AS NVARCHAR) AS ParteTrabajo,
            CAST(m.Anulaciones AS NVARCHAR) AS Anulaciones,
            CAST(m.ValorAnulaciones AS NVARCHAR) AS ValorAnulaciones,
            CAST(m.Simulaciones AS NVARCHAR) AS Simulaciones,
            CAST(m.ValorSimulaciones AS NVARCHAR) AS ValorSimulaciones,
            CAST(m.Sobrante AS NVARCHAR) AS Sobrante
             
        FROM
            movimientos AS m
		inner join
			tipomovimiento as tm on tm.Id = m.IdTipoMovimiento
		inner JOIN 
			usuarios us ON m.IdSupervisor = us.Id
		inner JOIN 
			usuarios uc ON m.IdCajero = uc.Id
        WHERE
             m.IdPeaje=@IdPeaje and m.IdTipoMovimiento<>3 and 
             m.Fecha BETWEEN @fecha_inicio AND @fecha_fin

        order by m.Fecha asc;
            
          
    
    `;
    const params = [
        { name: 'IdPeaje', type: sql.Int, value: id_peaje },
        { name: 'fecha_inicio', type: sql.DateTime, value: fecha_inicio },
        { name: 'fecha_fin', type: sql.DateTime, value: fecha_fin }
    ];

    try {
        const result = await executeQuery(query, params);
        return result; // Devuelve el Id del nuevo movimiento
    } catch (error) {
        console.error('❌ ERROR en getApertura:', error);
        throw error;
    }

}



module.exports=Movimientos;