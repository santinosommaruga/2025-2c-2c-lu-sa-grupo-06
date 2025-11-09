import { PedidoController } from '../controllers/PedidoController.js';  
import express from 'express';

const pathPedido = '/pedidos'


export default function pedidosRoutes(getController) {
    const router = express.Router();
    
    router.post(pathPedido, (req,res) => {
        getController(PedidoController).crearPedido(req,res);
    });

    router.get(pathPedido + "/usuario/:idUsuario", (req,res)=>{
        getController(PedidoController).listarPedidos(req,res);
    });

    router.put(`${pathPedido}/:id/:estado`, (req, res) => {
        getController(PedidoController).cambiarEstadoPedido(req, res);
    });

    router.get(`${pathPedido}/:id`, (req, res) => {
        getController(PedidoController).obtenerPedidoPorId(req, res);
    })

    return router;
}