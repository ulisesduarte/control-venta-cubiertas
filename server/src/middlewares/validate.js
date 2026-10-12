//middleware es una funcion que se ejecuta antes del controller y decide si la peticion sigue o se corta
export const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    //si la validacion falla, se envia un error 400 con los detalles de la validacion
    if(!result.success) {
        return res.status(400).json({
            error: "Datos de entrada inválidos",
            details: result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    req.body = result.data;
    next();
}