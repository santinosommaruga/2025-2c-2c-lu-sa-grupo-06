import dotenv from "dotenv";
import express from "express";
import {Server} from "./server/server.js"

import routes from "./server/routes/routes.js"

import { PedidoController } from "./server/controllers/PedidoController.js";
import { PedidoService } from "./server/services/PedidoService.js";
import { PedidoRepository } from "./server/models/repositories/PedidoRepository.js";

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000
dotenv.config()

const server = new Server(app,port)

app.get("/health", (req,res) => {
  res.send("ok")
})

const pedidoRepository = new PedidoRepository()
const pedidoService = new PedidoService(pedidoRepository)
const pedidosController = new PedidoController(pedidoService)

server.setController(PedidoController, pedidosController)

routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();