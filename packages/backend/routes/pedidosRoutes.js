import express from 'express';
import { PedidosController } from '../controllers/PedidoController.js';  

const pathPedido = '/pedido'


export default function pedidosRoutes(getController) {
    const router = express.Router();
    
    router.post(pathPedido, (req,res) => {
        pedidosController.crearPedido(req,res);
    });


    return router;
}