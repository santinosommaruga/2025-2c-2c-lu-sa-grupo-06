import express from "express";
import { productosErrorHandler } from "../middlewares/productosMiddleware.js";
import { loggerMiddleware } from "../middlewares/loggerMiddleware.js";

const pathProductos = "/productos";

export default function productosRoutes(getController) {
    const router = express.Router();

    router.use(loggerMiddleware);


    //Buscar productos segun vendedor
    router.get(pathProductos + "/:idVendedor", async (req, res, next) => {
        try {
            await getController(ProductosController).obtenerPorVendedor(req, res);
        } catch (err) {
            next(err);
        }
    });

    //Buscar productos mas caros
    router.get(pathProductos + "/:idVendedor/mayor_precio", async (req, res, next) => {
        try {
            await getController(ProductosController).obtenerMasCaros(req, res);
        } catch (err) {
            next(err);
        }
    });

    //Buscar productos mas baratos
    router.get(pathProductos + "/:idVendedor/menor_precio", async (req, res, next) => {
        try {
            await getController(ProductosController).obtenerMasBaratos(req, res);
        } catch (err) {
            next(err);
        }
    });

    //Buscar productos mas vendidos
    router.get(pathProductos + "/:idVendedor/mas_vendido", async (req, res, next) => {
        try {
            await getController(ProductosController).obtenerMasVendidos(req, res);
        } catch (err) {
            next(err);
        }
    });


    router.use(productosErrorHandler);

    return router;
}