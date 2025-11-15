import { PedidoController } from '../controllers/PedidoController.js';  
import express from 'express';
import { verificarToken } from '../middlewares/authMiddleware.js';

const pathPedido = '/pedidos'


export default function pedidosRoutes(getController) {
    const router = express.Router();
    
    router.post(pathPedido, verificarToken ,async (req,res) => {
        await getController(PedidoController).crearPedido(req,res);
    });

    router.get(pathPedido, verificarToken, async (req,res)=>{
        await getController(PedidoController).listarPedidos(req,res);
    });

    router.put(`${pathPedido}/:id/:estado`, async (req, res) => {
        await getController(PedidoController).cambiarEstadoPedido(req, res);
    });

    router.get(`${pathPedido}/:id`, async (req, res) => {
        await getController(PedidoController).obtenerPedidoPorId(req, res);
    })

    return router;
}