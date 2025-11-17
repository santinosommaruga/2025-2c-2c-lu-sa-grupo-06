import { expect, jest } from "@jest/globals";
import { Pedido } from "../server/models/entities/Pedido/pedido.js";
import { EstadoPedido, TipoUsuario } from "../server/models/entities/enum.js";
import { Usuario } from "../server/models/entities/usuario.js";
import { Moneda } from "../server/models/entities/enum.js";
import { PedidoService } from "../server/services/PedidoService.js";
import { DireccionEntrega } from "../server/models/entities/Pedido/direccionEntrega.js";

const mockPedidoService = {
        calcularPrecioUnitario: jest.fn(async(precio, monedaProducto, monedaPedido) =>{
            return precio;
        })
    }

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
    const direccionEjemplo = new DireccionEntrega(("Arg", "CABA", "CABA"), ("Medrano", 930), "1416");

    test("Estructura de búsqueda de historial de pedidos por paginación", async () => {

        const usuarioId = "68e00c6a765b1c9365c53be2";

        const sampleData = [
            new Pedido(usuarioEjemplo, Moneda.Peso_Arg, direccionEjemplo),
            new Pedido(usuarioEjemplo, Moneda.Real, direccionEjemplo),
        ];

        mockRepoPedido.listarTodosPorPagina.mockResolvedValue(sampleData);
        mockRepoPedido.contarTodos.mockResolvedValue(4);

        const resultado = await pedidoService.listarPedidos(1, 2, usuarioId, usuarioEjemplo.tipo);

        expect(mockRepoPedido.listarTodosPorPagina).toHaveBeenCalledWith(1, 2, { comprador: usuarioId}); //el filtro ese que genera el service
        expect(mockRepoPedido.contarTodos).toHaveBeenCalledWith({comprador: usuarioId});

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
        const motivoCancelacion = "me arrepentí";

        const mockPedido = {
            id: idPedido,
            comprador: usuarioEjemplo,
            estado: EstadoPedido.Pendiente,
            actualizarEstado: jest.fn().mockImplementation(function (nuevoEstado, usuario, motivo) {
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
        
        const resultado = await pedidoService.cambiarEstadoPedido(idPedido, EstadoPedido.Cancelado, motivoCancelacion);

        expect(mockRepoPedido.obtenerPorId).toHaveBeenCalledWith(idPedido);
        expect(mockPedido.actualizarEstado).toHaveBeenCalledWith(EstadoPedido.Cancelado, mockPedido.comprador, motivoCancelacion)
        expect(mockRepoPedido.actualizar).toHaveBeenCalledWith(idPedido, mockPedido);
        expect(mockNotificacionService.enviarNotificacion).toHaveBeenCalledWith(mockPedido);
        expect(resultado.estado).toBe(EstadoPedido.Cancelado);

    })

    test("Si no encuentra el pedido, no se puede cancelar", async () => {
        const idPedido = mockRepoPedido.obtenerPorId.mockResolvedValue(null)

        expect(async () => await pedidoService.cambiarEstadoPedido(idPedido, EstadoPedido.Cancelado, "ya encontré el producto en otro lado").toThrow());
                    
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
        const motivoEnvio = "Pedido enviado";

        const mockPedido = {
            id: idPedido,
            comprador: usuarioEjemplo,
            estado: EstadoPedido.En_Preparacion,
            actualizarEstado: jest.fn().mockImplementation(function (nuevoEstado, usuario, motivo) {
                 this.estado = nuevoEstado; 
            }),         
        };
       // const pedidoAEnviar = new Pedido(usuarioEjemplo, Moneda.Real, direccionEjemplo)

        mockRepoPedido.obtenerPorId.mockResolvedValue(mockPedido);
        mockRepoPedido.actualizar.mockResolvedValue(mockPedido);
        mockNotificacionService.enviarNotificacion.mockResolvedValue();

        const resultado = await pedidoService.cambiarEstadoPedido(idPedido, EstadoPedido.Enviado, motivoEnvio);


        expect(mockRepoPedido.obtenerPorId).toHaveBeenCalledWith(idPedido);
        expect(mockPedido.actualizarEstado).toHaveBeenCalledWith(EstadoPedido.Enviado, mockPedido.comprador, motivoEnvio);
        expect(mockRepoPedido.actualizar).toHaveBeenCalledWith(idPedido, mockPedido);
        expect(mockNotificacionService.enviarNotificacion).toHaveBeenCalledWith(mockPedido);
        expect(resultado.estado).toBe(EstadoPedido.Enviado);

    })
})

describe("PedidoService.crearPedido", () => {

     const mockRepoPedido = {
        guardar: jest.fn(),
    };
    const mockNotificacionService = {
        enviarNotificacion: jest.fn(),
    };
    const mockRepoUsuario = {
        buscarPorId: jest.fn(),
    };
    const mockProductoService = {
        buscarPorId: jest.fn(),
        reducirStock: jest.fn(),
    };

    const pedidoService = new PedidoService(mockRepoPedido, mockNotificacionService, mockRepoUsuario, mockProductoService);
    
    pedidoService.calcularPrecioUnitario = mockPedidoService.calcularPrecioUnitario;
   
    const idComprador = "68e2ac92ca304178cdbb60c9";
    const idProducto = "65e2ac92ca584178cdbb30c4";
    const idPedido = "69e2ac22ca7941234cdba32d6"

    test("Crea un pedido correctamente", async () => {

        const comprador = new Usuario("Carlos", TipoUsuario.Comprador);
        comprador.id = idComprador;

        const mockProducto = {
            id: idProducto,
            titulo: "alfajor",
            estaDisponible: () => true,
            obtenerPrecio: () => 234,
        };

        const nuevoPedidoJSON = {
            comprador:  comprador.id,
            moneda: Moneda.Dolar_Usa,
            direccionEntrega: {
                ubicacion: {
                    pais: "ARG",
                    provincia: "Buenos Aires",
                    ciudad: "CABA",
                    
                },
                calle: {
                   calle: "Medrano",
                   altura: 123, 
                },
                codigoPostal: "1234",
            },
            items: [
                {
                    producto: idProducto,
                    cantidad: 2
                }
            ]
        };

        mockRepoUsuario.buscarPorId.mockResolvedValue(comprador);
        mockProductoService.buscarPorId.mockResolvedValue(mockProducto);
        mockProductoService.reducirStock.mockResolvedValue();
        mockRepoPedido.guardar.mockResolvedValue({ id: idPedido });
        mockNotificacionService.enviarNotificacion.mockResolvedValue();

        const resultado = await pedidoService.crearPedido(nuevoPedidoJSON);

        expect(mockRepoUsuario.buscarPorId).toHaveBeenCalledWith(comprador.id);
        expect(mockProductoService.buscarPorId).toHaveBeenCalledWith(idProducto);
        expect(mockProductoService.reducirStock).toHaveBeenCalledWith(idProducto, 2);
        expect(mockRepoPedido.guardar).toHaveBeenCalled();
        expect(mockNotificacionService.enviarNotificacion).toHaveBeenCalled();
        expect(resultado.id).toBe(idPedido);
    })

    test("Error por comprador invalido", async () => {
        
        const nuevoPedidoJSON = { comprador: "123" };

        mockRepoUsuario.buscarPorId.mockResolvedValue(null);

        expect(async () => await pedidoService.crearPedido(nuevoPedidoJSON)).rejects.toThrow();
    })

    test("Error por producto inexistente", async () => {

        const mockComprador = { 
            id: idComprador,
            tipo: TipoUsuario.Comprador
        };

        const nuevoPedidoJSON = {
            comprador: idComprador,
            items: [
                {
                    producto: "123",
                    cantidad: 1,
                }
            ]
        };

        mockRepoUsuario.buscarPorId.mockResolvedValue(mockComprador);
        mockProductoService.buscarPorId.mockResolvedValue(null);

        expect(async () => await pedidoService.crearPedido(nuevoPedidoJSON)).rejects.toThrow();
    })

    test("Error por falta de stock", async () => {

        const mockComprador = {
            id: idComprador,
            tipo: TipoUsuario.Comprador,
        }
        const mockProducto = {
            id: idProducto,
            titulo: "alfajor",
            estaDisponible: () => false,
        }; // el producto sí existe en la bd pero el stock no va a ser suficiente

        const nuevoPedidoJSON = {
            comprador: idComprador,
            moneda: Moneda.Dolar_Usa,
            direccionEntrega: {},
            items: [
                {
                    producto: idProducto,
                    cantidad: 10
                }
            ]
        };

        mockRepoUsuario.buscarPorId.mockResolvedValue(mockComprador);
        mockProductoService.buscarPorId.mockResolvedValue(mockProducto);

        expect(async () => await pedidoService.crearPedido(nuevoPedidoJSON)).rejects.toThrow()

    })


})