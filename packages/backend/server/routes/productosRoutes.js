import express from "express";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";
import { ProductoController } from "../controllers/ProductoController.js";
import { verificarToken } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/descargaMiddleware.js";

const pathProductos = "/productos";

export default function productosRoutes(getController) {
    const router = express.Router();

    router.use(loggerMiddleware);

    router.post(pathProductos, verificarToken, upload.any(), async (req, res, next) => {
        try {
            await getController(ProductoController).crearProducto(req, res);
        } catch (err) {
            console.error("ERROR EN ROUTER (POST PRODUCTO):", err);
            next(err);
        }
    });

    router.get(pathProductos + "/:id", (req, res) => {
        getController(ProductoController).buscarProductoPorId(req, res);
    });

    //Buscar productos puede ser por vendedor o no
    router.get(pathProductos, async (req, res, next) => {
        try {
            await getController(ProductoController).buscarProductos(req, res);
        } catch (err) {
            next(err);
        }
    });

    router.delete(pathProductos + "/:id", verificarToken, async (req, res, next) => {
        try {
            await getController(ProductoController).borrarProducto(req,res);
        } catch (err){
            next(err);
        }
    });

    router.put(pathProductos + "/:id", verificarToken, upload.any(), async (req, res, next) => {
       try {
            await getController(ProductoController).actualizarProducto(req,res);
        } catch (err){
            console.error("ERROR EN ROUTER (PUT PRODUCTO):", err);
            next(err);
        }
    })


    return router;
}