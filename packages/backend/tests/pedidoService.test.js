import { jest } from "@jest/globals";
import { Pedido } from "../server/models/entities/Pedido/Pedido.js";
import { TipoUsuario } from "../server/models/entities/enum.js";
import { Usuario } from "../server/models/entities/Usuario.js";
import { Moneda } from "../server/models/entities/enum.js";
import { PedidoService } from "../server/services/PedidoService.js";
import { DireccionEntrega } from "../server/models/entities/Pedido/DireccionEntrega.js";

describe("PedidoService.listarPedidos", () => {
    const mockRepoPedido = {
        listarTodosPorPagina: jest.fn(),
        contarTodos: jest.fn(),
    };
    const mockNotificacionService = {};
    const mockRepoUsuario = {};
    const mockProductoService = {};  
    //en teoría estos 3 no los necesito para este test, pero creo que los necesito para instanciar el pedido service

    const pedidoService = new PedidoService(mockRepoPedido, mockNotificacionService, mockRepoUsuario, mockProductoService);
    const usuarioEjemplo = new Usuario("Pepe", TipoUsuario.Comprador);
    const direccionBase = new DireccionEntrega("Medrano", 930, 1416, "CABA", "CABA", "ARG", (123, 456));

    test("Estructura de búsqueda de historial de pedidos por paginación", async () => {

        const usuarioId = "68e00c6a765b1c9365c53be2";

        const sampleData = [
            new Pedido(usuarioEjemplo, Moneda.Peso_Arg, direccionBase),
            new Pedido(usuarioEjemplo, Moneda.Real, direccionBase),
        ];

        mockRepoPedido.listarTodosPorPagina.mockResolvedValue(sampleData);
        mockRepoPedido.contarTodos.mockResolvedValue(4);

        const resultado = await pedidoService.listarPedidos(1, 2, usuarioId);

        expect(mockRepoPedido.listarTodosPorPagina).toHaveBeenCalledWith(1, 2, usuarioId);
        expect(mockRepoPedido.contarTodos).toHaveBeenCalledWith(usuarioId);

        expect(resultado).toEqual({
            pagina: 1,
            porPagina: 2,
            total: 4,
            totalPaginas: Math.ceil(4/2),
            data: sampleData,
        })

    })
})

