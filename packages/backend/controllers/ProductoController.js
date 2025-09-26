import { z } from "zod";

export class ProductoController {

    constructor(ProductoService){
        this.ProductoService = ProductoService;
    }

    async obtenerPorVendedor(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.productoService.buscarTodos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }


    async obtenerMasCaros(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.productoService.buscarMasCaros(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }

    async obtenerMasBaratos(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.productoService.buscarMasBaratos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }
    

    async obtenerMasVendidos(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.productoService.buscarMasVendidos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }

}
