import "dotenv/config";
import app from "./app.js";

//define un puerto
const PORT = process.env.PORT || 3000;

//escucha en el puerto definido
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

