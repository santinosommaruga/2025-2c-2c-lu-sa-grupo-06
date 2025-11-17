import request from "supertest";
import { buildTestServer } from "./utils/buildTestServer.js";
import { PedidoService } from "../../server/services/PedidoService.js";
import pedidosRoutes from "../../server/routes/pedidosRoutes.js";
import { PedidoController } from "../../server/controllers/PedidoController.js";
import { expect, jest } from "@jest/globals";
import jwt from "jsonwebtoken"; 
import { EstadoPedido } from "../../server/models/entities/enum.js"; 

// mocks

const TEST_SECRET = 'tu_secreto_seguro';
const TEST_USER_ID_VENDEDOR = "60c841a0e67c8d0012345678";
const TEST_USER_ID_COMPRADOR = "60c841a0e67c8d0012345679";

const mockPedidoRepo = {
  listarTodosPorPagina: jest.fn(), 
  contarTodos: jest.fn(),        
};

const mockNotificacionService = { };
const mockUsuarioService = { buscarPorId: jest.fn() }; 
const mockProductoService = { buscarPorVendedor: jest.fn() }; 

const pedidoService = new PedidoService(
    mockPedidoRepo,
    mockNotificacionService,
    mockUsuarioService,
    mockProductoService 
);
const pedidoController = new PedidoController(pedidoService);

const server = buildTestServer();
server.addRoute(pedidosRoutes);
server.setController(PedidoController, pedidoController);
server.configureRoutes(); 

const tokenVendedor = jwt.sign(
    { id: TEST_USER_ID_VENDEDOR, tipo: "VENDEDOR" },
    TEST_SECRET, 
    { expiresIn: '1h' }
);

const vendedorMock = { id: "1", nombre: "Luis"}

const pedidoMock = {
    id: "1",
    comprador: { id: TEST_USER_ID_COMPRADOR, nombre: "Carlos" },
    estado: "CONFIRMADO",
    moneda: "PESO_ARG",
    calcularTotal: () => 100, 
    fechaCreacion: new Date().toISOString(),
    obtenerVendedor: jest.fn(() => vendedorMock),
    items: [{ 
        id: "1",
        producto: { id: "1", titulo: "Remera Test", precio: 100, moneda: "PESO_ARG" },
        cantidad: 1, 
    }],
};


// tests

describe("GET /pedidos (Listar Pedidos por TipoUsuario y Paginación)", () => {
    
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("VENDEDOR: caso exitoso con verificación de paginación", async () => {
        
        // mocks específicos del test
        const totalMock = 500;
        const pagMock = 2;
        const limiteMock = 10;
        const pedidosPaginadosMock = Array(limiteMock).fill(pedidoMock);

        mockProductoService.buscarPorVendedor.mockResolvedValue([{ id: '1' }]); 
            
        mockPedidoRepo.listarTodosPorPagina.mockResolvedValue(pedidosPaginadosMock);
        mockPedidoRepo.contarTodos.mockResolvedValue(totalMock); 

        const res = await request(server.app)
            .get(`/pedidos?page=${pagMock}&limit=${limiteMock}`) 
            .set("Authorization", `Bearer ${tokenVendedor}`); 

       //verificaciones

        expect(res.status).toBe(200);
        
        expect(res.body.pagina).toBe(pagMock);
        expect(res.body.porPagina).toBe(limiteMock);
        expect(res.body.totalPedidos).toBe(totalMock);
        expect(res.body.totalPaginas).toBe(Math.ceil(totalMock / limiteMock)); 
        
        
        expect(res.body.pedidos).toHaveLength(limiteMock);
        
        expect(mockProductoService.buscarPorVendedor).toHaveBeenCalledWith(TEST_USER_ID_VENDEDOR);

        const primerPedido = res.body.pedidos[0];
        expect(primerPedido.vendedorNombre).toBe("Luis");
        expect(primerPedido.items[0].titulo).toBe("Remera Test");
    });

    test("COMPRADOR: Caso de Acceso Denegado (Token Faltante)", async () => {

        const res = await request(server.app)
            .get("/pedidos"); 

        expect(res.status).toBe(401); 
        expect(res.body.message).toBe("Token no proporcionado");
    });
    
});