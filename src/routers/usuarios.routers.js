import { Router } from "express";
import { obteniendoUsuarios, obteniendoUnUsuario, creandoUsuarios, eliminandoUsuarios, actualizandoUsuariosput, actualizandoUsuariospatch } from "../controllers/usuarios.controllers.js";
const router = Router();

router.get('/usuarios', obteniendoUsuarios);
router.get('/usuarios/:id', obteniendoUnUsuario);
router.post('/usuarios', creandoUsuarios);
router.delete('/usuarios/:id', eliminandoUsuarios);
router.put('/usuarios/:id', actualizandoUsuariosput);
router.patch('/usuarios/:id', actualizandoUsuariospatch);



export default router;