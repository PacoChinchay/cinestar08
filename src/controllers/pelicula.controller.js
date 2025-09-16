import { pool } from "../Db.js";

export const getPeliculas = async (req, res) => {
try {
    const [rows] = await pool.query('CALL sp_getPeliculas()');
    const peliculas = rows[0];

    if (!peliculas.length) {
      return res.status(404).json({
        message: 'No hay películas registradas',
        status: 404
      });
    }

    res.status(200).json({
      peliculas,
      status: 200
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener las películas',
      status: 500
    });
  }
};

export const getPeliculaById = async (req, res) => {
try {
    const { id } = req.params;
    const [rows] = await pool.query('CALL sp_getPelicula(?)', [id]);
    const pelicula = rows[0];

    if (!pelicula.length) {
      return res.status(404).json({
        message: 'Película no encontrada',
        status: 404
      });
    }

    res.status(200).json({
      pelicula: pelicula[0],
      status: 200
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener la película',
      status: 500
    });
  }
};

export const getPeliculasByEstado = async (req, res) => {
  try {
    const { estado } = req.params;

    let idEstado;
    if (estado.toLowerCase() === "estreno") {
      idEstado = 1;
    } else if (estado.toLowerCase() === "cartelera") {
      idEstado = 2;
    } else {
      return res.status(400).json({
        message: "Estado inválido. Usa 'estreno' o 'cartelera'",
        status: 400
      });
    }

    const [rows] = await pool.query("CALL sp_getPeliculas(?)", [idEstado]);
    const peliculas = rows[0];

    if (!peliculas.length) {
      return res.status(404).json({
        message: `No hay películas en ${estado}`,
        status: 404
      });
    }

    res.status(200).json({ peliculas, status: 200 });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error al obtener las películas por estado",
      status: 500
    });
  }
};