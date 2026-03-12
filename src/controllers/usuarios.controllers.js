import {pool} from '../../data/miconexion.js';

//_____________________________________________________obtener todos los registros o realizar una consulta general a toda la tabla (GET)
//export const obteniendousUarios = (req, res) => res.send('obteniendo usuarios');
export const obteniendoUsuarios = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM tabla_usuarios');
        res.json(rows);
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }
    
}

//_____________________________________________________obtener un registro o consultar un solo registro por id (GET/:ID)
export const obteniendoUnUsuario = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM tabla_usuarios WHERE id=?', [req.params.id]);
        //console.log(rows);
        if (rows.length <= 0) return res.status(404).json({
            message: 'usuario no encontradooooo'
        });
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }
}


//_____________________________________________________crear nuevo registro(post)
export const creandoUsuarios = async (req, res) => {
    //console.log(req.body);
    const {nombre, nom_usuario, contra_usuario} = req.body;
    try {
        
        const [rows] = await pool.query('INSERT INTO tabla_usuarios(nombre, nom_usuario, contra_usuario) VALUES ("?", "?", "?")', [nombre, nom_usuario, contra_usuario]);          //INSERT INTO `tabla_usuarios` (`id`, `nombre`, `nom_usuario`, `contra_usuario`) VALUES (NULL, 'pedro', 'pedrito', '123456');
        res.send({
            id: rows.insertId,
            nombre,
            nom:nom_usuario,
            contra_usuario,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }    
}

//_____________________________________________________ELIMINAR UN REGISTRO (DELETE/:ID)
export const eliminandoUsuarios = async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM tabla_usuarios WHERE id=?', [req.params.id]);
        //console.log(result);
        if (result.affectedRows <= 0) return res.status(404).json({
            message: 'usuario no encontrado'
        });
        res.sendStatus(204);
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }
}

 
//_____________________________________________________ACTUALIZAR UN REGISTRO (put/:ID) sirve para actualizar todos los campos de un registro en especifico
export const actualizandoUsuariosput = async (req, res) => {
    const {id} = req.params;
    const {nombre, nom_usuario, contra_usuario} = req.body;
    try {
        const [result] = await pool.query('UPDATE tabla_usuarios SET nombre="?",nom_usuario="?",contra_usuario="?" WHERE id=?', [nombre, nom_usuario, contra_usuario, id]);
        //console.log(nombre, nom_usuario, contra_usuario);
        console.log(result);
        if (result.affectedRows === 0) return res.status(404).json({
            message: 'usuario no existe'
        });
        const [rows] = await pool.query('SELECT * FROM tabla_usuarios WHERE id=?', [id]);
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }    
}


//_____________________________________________________ACTUALIZAR UN REGISTRO (patch/:ID) sirve para actualizar unicamente algun campo en especifico de  un registro y omitir campos en los campos que no se le indicquen
export const actualizandoUsuariospatch = async (req, res) => {
    const {id} = req.params;
    const {nombre, nom_usuario, contra_usuario} = req.body;
    try {
        const [result] = await pool.query('UPDATE tabla_usuarios SET nombre = IFNULL(?, nombre), nom_usuario = IFNULL(?, nom_usuario), contra_usuario = IFNULL(?, contra_usuario) WHERE id=?', [nombre, nom_usuario, contra_usuario, id]);
        //UPDATE tabla_usuarios SET nombre=IFNULL("JON", "JONS"),nom_usuario=IFNULL("JONCITO", "JONCITOS"),contra_usuario=IFNULL("1", "1S") WHERE id=8
        //console.log(nombre, nom_usuario, contra_usuario);
        console.log(result);
        if (result.affectedRows === 0) return res.status(404).json({
            message: 'usuario no existe'
        });
        const [rows] = await pool.query('SELECT * FROM tabla_usuarios WHERE id=?', [id]);
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({
            message: 'ocurrio un error, checalo'
        }); 
    }
}