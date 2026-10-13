// Clase personalizada para manejar errores en la aplicación
export class AppError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}