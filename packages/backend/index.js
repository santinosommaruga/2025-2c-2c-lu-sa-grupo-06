import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import express from "express";
import cors from "cors";
import {Server} from "./server/server.js"

import routes from "./server/routes/routes.js"
import { UsuarioService } from "./server/services/UsuarioService.js";
import { PedidoController } from "./server/controllers/PedidoController.js";
import { PedidoService } from "./server/services/PedidoService.js";
import { CategoriaService } from "./server/services/CategoriaService.js";
import { PedidoRepository } from "./server/models/repositories/PedidoRepository.js";
import { ProductoRepository } from "./server/models/repositories/ProductoRepository.js";
import { ProductoService } from "./server/services/ProductoService.js";
import { ProductoController } from "./server/controllers/ProductoController.js";
import { NotificacionRepository } from "./server/models/repositories/NotificacionRepository.js";
import { NotificacionController } from "./server/controllers/NotificacionController.js";
import { CategoriaController } from "./server/controllers/CategoriaController.js";
import { NotificacionService } from "./server/services/NotificacionService.js";
import { FactoryNotificacion } from "./server/models/entities/Notificacion/factoryNotificacion.js";
import { UsuarioRepository } from "./server/models/repositories/UsuarioRepository.js";
import { CategoriaRepository } from "./server/models/repositories/CategoriaRepository.js";
import { UsuarioController } from "./server/controllers/UsuarioController.js";
import { ZodMiniCustomStringFormat } from "zod/mini";
import { MongoDBClient } from "./server/config/database.js";


const rutaFisicaImagenes = process.env.RUTA_IMAGENES;

const whitelist = ['https://mellow-horse-efbc39.netlify.app','http://localhost:3000'];

const corsOptions = {
  origin: function (origin, callback) {
    // 'origin' es la URL que te está llamando (tu Netlify)

    // Permite la URL de la whitelist.
    // El `!origin` permite peticiones sin origen (como Postman o pruebas del servidor)
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('No permitido por CORS'));
    }
  },
  optionsSuccessStatus: 200 
};


const app = express();
app.use(express.json());
app.use(cors(corsOptions));
//app.use('/media', express.static(rutaFisicaImagenes));

const port = process.env.PORT || 8000;
dotenv.config()

const server = new Server(app,port)

app.get("/health", (req,res) => {
  res.send("ok")
})

/*
if (!rutaFisicaImagenes) {
  console.error(
    "Error: La variable de entorno IMAGENES_TP_RUTA no está definida."
  );
  process.exit(1);
}
*/

const usuarioRepository = new UsuarioRepository()
const categoriaRepository = new CategoriaRepository()
const productoRepository = new ProductoRepository()
const pedidoRepository = new PedidoRepository()
const notificacionRepository = new NotificacionRepository()

const factoryNotificacion = new FactoryNotificacion()

const usuarioService = new UsuarioService(usuarioRepository)
const productoService = new ProductoService(productoRepository, usuarioService)
const notificacionService = new NotificacionService(notificacionRepository, factoryNotificacion)
const pedidoService = new PedidoService(pedidoRepository, notificacionService, usuarioService, productoService)
const categoriaService = new CategoriaService(categoriaRepository)

const usuarioController = new UsuarioController(usuarioService)
server.setController(UsuarioController, usuarioController)
const productoController = new ProductoController(productoService)
const notificacionController = new NotificacionController(notificacionService)
const pedidosController = new PedidoController(pedidoService)
const categoriasController = new CategoriaController(categoriaService)

server.setController(ProductoController, productoController)
server.setController(PedidoController, pedidosController)
server.setController(NotificacionController, notificacionController)
server.setController(CategoriaController, categoriasController)

routes.forEach(route => server.addRoute(route))
server.configureRoutes();

// Este middleware se coloca DESPUÉS de configurar las rutas
// para atrapar cualquier error que ocurra en ellas (ej. de Multer)
app.use((err, req, res, next) => {
    console.error("--- ¡ERROR GLOBAL CAPTURADO! ---");
    console.error(err); 
    console.error("-------------------------------");
    res.status(err.statusCode || 500).json({
        error: err.message || 'Error interno del servidor'
    });
});



server.launch();


MongoDBClient.connect();