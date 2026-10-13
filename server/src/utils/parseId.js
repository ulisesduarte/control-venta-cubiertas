import { AppError } from "./AppError.js";

export const parseId = (value) => {
    const id = Number(value);
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError("ID invalido", 400);
    }
    return id;
}