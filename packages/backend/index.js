import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import express from "express";
import {Server} from "./server/server.js"

import routes from "./server/routes/routes.js"

import { PedidoController } from "./server/controllers/PedidoController.js";
import { PedidoService } from "./server/services/PedidoService.js";
import { PedidoRepository } from "./server/models/repositories/PedidoRepository.js";
import { ProductoRepository } from "./server/models/repositories/ProductoRepository.js";
import { ProductoService } from "./server/services/ProductoService.js";
import { ProductoController } from "./server/controllers/ProductoController.js";
import { NotificacionRepository } from "./server/models/repositories/NotificacionRepository.js";
import { NotificacionController } from "./server/controllers/NotificacionController.js";
import { Notificacion } from "./server/models/entities/Notificacion/notificacion.js";
import { NotificacionService } from "./server/services/NotificacionService.js";
import { FactoryNotificacion } from "./server/models/entities/Notificacion/factoryNotificacion.js";
import { UsuarioRepository } from "./server/models/repositories/UsuarioRepository.js";
import { CategoriaRepository } from "./server/models/repositories/CategoriaRepository.js";
import { ItemPedidoRepository } from "./server/models/repositories/ItemPedidoRepository.js";
import { ZodMiniCustomStringFormat } from "zod/mini";
import { MongoDBClient } from "./server/config/database.js";

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000
dotenv.config()

const server = new Server(app,port)

app.get("/health", (req,res) => {
  res.send("ok")
})


const usuarioRepository = new UsuarioRepository()
const categoriaRepository = new CategoriaRepository()
const productoRepository = new ProductoRepository()
const itemPedidoRepository = new ItemPedidoRepository()
const pedidoRepository = new PedidoRepository()
const notificacionRepository = new NotificacionRepository()

const factoryNotificacion = new FactoryNotificacion()

const productoService = new ProductoService(productoRepository, usuarioRepository)
const notificacionService = new NotificacionService(notificacionRepository, factoryNotificacion)
const pedidoService = new PedidoService(pedidoRepository, itemPedidoRepository, notificacionService, usuarioRepository, productoService)


const productoController = new ProductoController(productoService)
const notificacionController = new NotificacionController(notificacionService)
const pedidosController = new PedidoController(pedidoService)

server.setController(ProductoController, productoController)
server.setController(PedidoController, pedidosController)
server.setController(NotificacionController, notificacionController)

routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();


MongoDBClient.connect();