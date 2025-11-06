import pedidosRoutes from "./pedidosRoutes.js"
import productosRoutes from "./productosRoutes.js"
import notificacionesRoutes from "./notificacionesRoutes.js"
import { swaggerRoutes } from "./swaggerRoutes.js"
import categoriasRoutes from "./categoriasRoutes.js"
import usuariosRoutes from "./usuariosRoutes.js"

const routes = [
    usuariosRoutes,
    pedidosRoutes,
    productosRoutes,
    notificacionesRoutes,
    categoriasRoutes,
    swaggerRoutes
]
export default routes