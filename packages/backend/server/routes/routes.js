import pedidosRoutes from "./pedidosRoutes.js"
import productosRoutes from "./productosRoutes.js"
import notificacionesRoutes from "./notificacionesRoutes.js"
import { swaggerRoutes } from "./swaggerRoutes.js"

const routes = [
    pedidosRoutes,
    productosRoutes,
    notificacionesRoutes,
    swaggerRoutes
]
export default routes