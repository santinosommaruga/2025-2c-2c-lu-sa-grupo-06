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

    const mockNotificacionService = {
        enviarNotificacion: jest.fn()
    };
    const mockRepoUsuario = {}
    const mockProductoService = {}
    

    const pedidoService = new PedidoService(mockRepoPedido, mockNotificacionService, mockRepoUsuario, mockProductoService);
    const usuarioEjemplo = new Usuario("Gustavo", TipoUsuario.Comprador);
    //const direccionEjemplo = new DireccionEntrega("Av Santa Fe", 4300, 1425, "CABA", "CABA", "ARG", (132, 465));

    test("El pedido se cancela exitosamente", async () => {
        
         const idPedido = "68e2ac92ca304178cdbb60c9";

        const mockPedido = {
            id: idPedido,
            comprador: usuarioEjemplo,
            estado: EstadoPedido.Pendiente,
            actualizarEstado: jest.fn().mockImplementation(function (nuevoEstado) {
                 this.estado = nuevoEstado; // Simula el cambio de estado
            }),
         };

        //const pedidoACancelar = new Pedido(usuarioEjemplo, Moneda.Peso_Arg, direccionEjemplo)
       // const idPedido = pedidoACancelar.id = "68e2ac58ca304178cdbb60c7"

        mockRepoPedido.obtenerPorId.mockResolvedValue(mockPedido);
       /* mockPedido.actualizarEstado.mockResolvedValue(
        {
        estado: EstadoPedido.Cancelado,
        usuario: usuarioEjemplo,
        motivo: "me arrepentí"
    });*/ //Este no sé si va porque actualizar es un void
      //  mockPedido.actualizarEstado
        mockRepoPedido.actualizar.mockResolvedValue(mockPedido);
        mockNotificacionService.enviarNotificacion.mockResolvedValue();
        
        const resultado = await pedidoService.cancelarPedido(idPedido, "me arrepentí");

        expect(mockRepoPedido.obtenerPorId).toHaveBeenCalledWith(idPedido);
        expect(mockPedido.actualizarEstado).toHaveBeenCalledWith(EstadoPedido.Cancelado, usuarioEjemplo, "me arrepentí")
        expect(mockRepoPedido.actualizar).toHaveBeenCalledWith(idPedido, mockPedido);
        expect(mockNotificacionService.enviarNotificacion).toHaveBeenCalledWith(mockPedido);
        expect(resultado.estado).toBe(EstadoPedido.Cancelado);

    })

    test("Si no encuentra el pedido, no se puede cancelar", async () => {
        const idPedido = mockRepoPedido.obtenerPorId.mockResolvedValue(null)

        expect(async () => await pedidoService.cancelarPedido(idPedido, "ya encontré el producto en otro lado").toThrow());
                    
    })

});


describe("Envio de un pedido", () => {
    const mockRepoPedido = {
        obtenerPorId: jest.fn(),
        actualizar: jest.fn()
    };

    const mockNotificacionService = {
        enviarNotificacion: jest.fn()
    }
    
    const mockRepoUsuario = {}
    const mockProductoService = {}

    const pedidoService = new PedidoService(mockRepoPedido, mockNotificacionService, mockRepoUsuario, mockProductoService);
    const usuarioEjemplo = new Usuario("Gustavo", TipoUsuario.Comprador);
    //const direccionEjemplo = new DireccionEntrega("Av Santa Fe", 4300, 1425, "CABA", "CABA", "ARG", (132, 465));

    test("Envio de un pedido correctamente", async () => {

        const idPedido = "68e2ac92ca304178cdbb60c9";

        const mockPedido = {
            id: idPedido,
            comprador: usuarioEjemplo,
            actualizarEstado: jest.fn().mockImplementation(function (nuevoEstado) {
                 this.estado = nuevoEstado; 
        }),         
    };
       // const pedidoAEnviar = new Pedido(usuarioEjemplo, Moneda.Real, direccionEjemplo)

        mockRepoPedido.obtenerPorId.mockResolvedValue(mockPedido);
        mockRepoPedido.actualizar.mockResolvedValue(mockPedido);
        mockNotificacionService.enviarNotificacion.mockResolvedValue();

        const resultado = await pedidoService.enviarPedido(idPedido);


        expect(mockRepoPedido.obtenerPorId).toHaveBeenCalledWith(idPedido);
        expect(mockPedido.actualizarEstado).toHaveBeenCalledWith(EstadoPedido.Enviado, usuarioEjemplo, "Pedido enviado");
        expect(mockRepoPedido.actualizar).toHaveBeenCalledWith(idPedido, mockPedido);
        expect(mockNotificacionService.enviarNotificacion).toHaveBeenCalledWith(mockPedido);
        expect(resultado.estado).toBe(EstadoPedido.Enviado);

    })
})






/* async enviarPedido(id) {
        const pedido = await this.PedidoRepository.obtenerPorId(id);
        if (!pedido) {
            throw new Error(`El pedido con id ${id} no existe`);
        }

        pedido.actualizarEstado(EstadoPedido.Enviado, pedido.usuario);
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido);

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoActualizado)

        return pedidoActualizado;
    } */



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
