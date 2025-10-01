import { PedidoController } from '../controllers/PedidoController.js';  
import express from 'express';

const pathPedido = '/pedidos'


export default function pedidosRoutes(getController) {
    const router = express.Router();
    
    router.post(pathPedido, (req,res) => {
        getController(PedidoController).crearPedido(req,res);
    });

    router.get(pathPedido, (req,res)=>{
        getController(PedidoController).listarPedidos(req,res);
    });

    router.put(`${pathPedido}/:id/cancelar`, (req, res) => {
        getController(PedidoController).cancelarPedido(req, res);
    });

    router.put(`${pathPedido}/:id/enviar`, (req, res) => {
        getController(PedidoController).enviarPedido(req, res);
    });

    return router;
}