import { pool } from "../Db.js";

export const getCines = async (req, res) => {
try {
    const [rows] = await pool.query('CALL sp_getCines()');

    const cines = rows[0];

    if (!cines.length) {
      return res.status(404).json({
        message: 'No hay cines registrados',
        status: 404
      });
    }

    res.status(200).json({
      cines,
      status: 200
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener los cines',
      status: 500
    });
  }
};

export const getCine = async (req, res) => {
try {
    const { id } = req.params;

    const [rows] = await pool.query('CALL sp_getCine(?)', [id]);

    const cine = rows[0];

    if (!cine.length) {
      return res.status(404).json({
        message: 'Cine no encontrado',
        status: 404
      });
    }

    res.status(200).json({
      cine: cine[0],
      status: 200
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener el cine',
      status: 500
    });
  }
};