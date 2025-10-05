import { jest } from "@jest/globals";
import { Pedido } from "../server/models/entities/Pedido/Pedido.js";
import { EstadoPedido, TipoUsuario } from "../server/models/entities/enum.js";
import { Usuario } from "../server/models/entities/Usuario.js";
import { Moneda } from "../server/models/entities/enum.js";
import { PedidoService } from "../server/services/PedidoService.js";
import { DireccionEntrega } from "../server/models/entities/Pedido/DireccionEntrega.js";
import { CambioEstadoPedido } from "../server/models/entities/Pedido/cambioEstadoPedido.js";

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
    const direccionEjemplo = new DireccionEntrega("Medrano", 930, 1416, "CABA", "CABA", "ARG", (123, 456));

    test("Estructura de búsqueda de historial de pedidos por paginación", async () => {

        const usuarioId = "68e00c6a765b1c9365c53be2";

        const sampleData = [
            new Pedido(usuarioEjemplo, Moneda.Peso_Arg, direccionEjemplo),
            new Pedido(usuarioEjemplo, Moneda.Real, direccionEjemplo),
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

describe("Cancelacion de un pedidoService", () => {
    const mockRepoPedido = {
        obtenerPorId: jest.fn(),
        actualizar: jest.fn()
    };

    const mockPedido = {
        actualizarEstado: jest.fn()
    };

    const mockNotificacionService = {
        enviarNotificacion: jest.fn()
    };
    const mockRepoUsuario = {}
    const mockProductoService = {}
    

    const pedidoService = new PedidoService(mockRepoPedido, mockNotificacionService, mockRepoUsuario, mockProductoService);
    const usuarioEjemplo = new Usuario("Gustavo", TipoUsuario.Comprador);
    const direccionEjemplo = new DireccionEntrega("Av Santa Fe", 4300, 1425, "CABA", "CABA", "ARG", (132, 465));

    test("El pedido se cancela exitosamente", async () => {
        
        // const usuarioId = "68e2ac92ca304178cdbb60c9";
        const idPedido = "68e2ac58ca304178cdbb60c7"
        const pedidoACancelar = new Pedido(usuarioEjemplo, Moneda.Peso_Arg, direccionEjemplo)

        const idPedidoEncontrado = mockRepoPedido.obtenerPorId.mockResolvedValue("68e2ac58ca304178cdbb60c7");
        mockPedido.actualizarEstado.mockResolvedValue(EstadoPedido.Cancelado, usuarioEjemplo, "me arrepentí");
        mockRepoPedido.actualizar.mockResolvedValue(idEncontrado, pedidoACancelar);
        mockNotificacionService.enviarNotificacion.mockResolvedValue(pedidoACancelar);
        
        const resultado = await pedidoService.cancelarPedido(idPedidoEncontrado, "me arrepentí");

        expect(mockRepoPedido.obtenerPorId).toHaveBeenCalledWith(idPedido)
        expect(mockPedido.actualizarEstado).toHaveBeenCalledWith(EstadoPedido.Cancelado, usuarioEjemplo, "me arrepentí")
        expect(mockRepoPedido.actualizar).toHaveBeenCalledWith(idEncontrado, pedidoACancelar);


    test("Si no encuentra el pedido, no se puede cancelar", async () => {
        const idPedido = mockRepoPedido.obtenerPorId.mockResolvedValue(null)

        expect(async () => await pedidoService.cancelarPedido(idPedido, "ya encontré el producto en otro lado").toThrow());
                    
    })
    })
})


/*async cancelarPedido(idPedido, motivo){
        const pedido = await this.PedidoRepository.obtenerPorId(idPedido)  obtiene el id gracias al repoPedido
        if(!pedido){
            throw new Error(`El pedido con id ${idPedido} no existe`) devuelve error si no existe
        }

        pedido.actualizarEstado(EstadoPedido.Cancelado, pedido.usuario, motivo); actualiza el estado del pedido a cancelado
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido) actualiza el pedido en el repo

        

        this.NotificacionService.enviarNotificacion(pedidoActualizado) // ENVIAR NOTIFICACION AL VENDEDOR

        return pedidoActualizado
    } */
