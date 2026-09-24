export const rolMiddleware = (req, res, next) => {
    const rol= req.usuario.rol;
    if(rol){
        if(rol==='admin'){
            next();
        }else{
            res.status(403).json({ "error": "No puedes realizar esta accion, no eres admin" });
        }
    }else{
        res.status(400).json({ "error": "No tienes un rol asignado" });
    }
}