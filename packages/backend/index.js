import dotenv from "dotenv";
import express from "express";
import {Server} from "./server/server.js"

import routes from "./server/routes/routes.js"

import { PedidoController } from "./server/controllers/PedidoController.js";
import { PedidoService } from "./server/services/PedidoService.js";
import { PedidoRepository } from "./server/models/repositories/PedidoRepository.js";
import { ProductoRepository } from "./server/models/repositories/ProductoRepository.js";
import { ProductoService } from "./server/services/ProductoService.js";
import { ProductoController } from "./server/controllers/ProductoController.js";

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000
dotenv.config()

const server = new Server(app,port)

app.get("/health", (req,res) => {
  res.send("ok")
})

const productoRepository = new ProductoRepository()
const pedidoRepository = new PedidoRepository()
const productoService = new ProductoService(productoRepository)
const productoController = new ProductoController(productoService)

const pedidoService = new PedidoService(pedidoRepository, productoRepository)
const pedidosController = new PedidoController(pedidoService)

server.setController(ProductoController, productoController)
server.setController(PedidoController, pedidosController)

routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();