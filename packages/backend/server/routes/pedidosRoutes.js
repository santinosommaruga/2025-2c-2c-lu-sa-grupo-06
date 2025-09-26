import { PedidoController } from '../controllers/PedidoController.js';  
import express from 'express';

const pathPedido = '/pedido'


export default function pedidosRoutes(getController) {
    const router = express.Router();
    
    router.post(pathPedido, (req,res) => {
        getController(PedidoController).crearPedido(req,res);
    });


    return router;
}