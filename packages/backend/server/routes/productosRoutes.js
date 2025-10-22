import express from "express";
import { productosErrorHandler } from "../middlewares/productosMiddleware.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";
import { ProductoController } from "../controllers/ProductoController.js";

const pathProductos = "/productos";

export default function productosRoutes(getController) {
    const router = express.Router();

    router.use(loggerMiddleware);

    router.post(pathProductos, (req,res) => {
        getController(ProductoController).crearProducto(req, res);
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

    router.delete(pathProductos + "/:id", async (req, res, next) => {
        try {
            await getController(ProductoController).borrarProducto(req,res);
        } catch (err){
            next(err);
        }
    });

    router.put(pathProductos + "/:id", async (req, res, next) => {
       try {
            await getController(ProductoController).actualizarProducto(req,res);
        } catch (err){
            next(err);
        }
    })


    /*
    //Buscar productos mas caros
    router.get(pathProductos + "/:idVendedor/mayor_precio", async (req, res, next) => {
        try {
            await getController(ProductoController).obtenerMasCaros(req, res);
        } catch (err) {
            next(err);
        }
    });

    //Buscar productos mas baratos
    router.get(pathProductos + "/:idVendedor/menor_precio", async (req, res, next) => {
        try {
            await getController(ProductoController).obtenerMasBaratos(req, res);
        } catch (err) {
            next(err);
        }
    });

    //Buscar productos mas vendidos
    router.get(pathProductos + "/:idVendedor/mas_vendido", async (req, res, next) => {
        try {
            await getController(ProductoController).obtenerMasVendidos(req, res);
        } catch (err) {
            next(err);
        }
    });
    */


    //router.use(productosErrorHandler);

    return router;
}