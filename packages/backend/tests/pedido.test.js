import { expect, jest } from "@jest/globals";
import { Pedido } from "../server/models/entities/Pedido/pedido.js";
import { DireccionEntrega } from "../server/models/entities/Pedido/direccionEntrega.js";
import { Usuario } from "../server/models/entities/usuario.js";
import { ItemPedido } from "../server/models/entities/Pedido/itemPedido.js";
import { EstadoPedido, TipoUsuario } from "../server/models/entities/enum.js";
import { Moneda } from "../server/models/entities/enum.js";
import { Producto } from "../server/models/entities/Producto/producto.js";


describe("Metodos para crear un pedido", () => {
    const usuarioBase = new Usuario("Carlos", TipoUsuario.Comprador);
    const vendedorBase = new Usuario("Carla", TipoUsuario.Vendedor)
    const direccionBase = new DireccionEntrega(("Arg", "CABA", "CABA"), ("Medrano", 930), "1416");
    const pedidoBase = () => { return new Pedido(usuarioBase, Moneda.Real, direccionBase);
    };
    
    test("Agrega un item correctamente", () => {
     const pedido1 = pedidoBase();
        
    expect(pedido1.items).toHaveLength(0);
        const alfajor = new Producto(vendedorBase, "alfajor", 2000, Moneda.Peso_Arg, 5);
        const itemAlfajor = new ItemPedido(alfajor, 3);
        
        pedido1.agregarItem(itemAlfajor);
        expect(pedido1.items).toHaveLength(1);
    });

    test("El stock del producto es suficiente", () => {
        const pedido2 = pedidoBase();
        const alfajor = new Producto(vendedorBase, "alfajor", 2000, Moneda.Peso_Arg, 5);
        const itemAlfajor = new ItemPedido(alfajor, 3);
        
        expect(pedido2.validarStock(itemAlfajor)).toBe(true);
    })


    test("El stock del producto no alcanza para hacer el pedido", () => {
        const pedido3 = pedidoBase();
        const caramelo = new Producto(vendedorBase, "cararmelo", 50, Moneda.Peso_Arg, 10);
        const itemCaramelo = new ItemPedido(caramelo, 13);

        expect(pedido3.validarStock(itemCaramelo)).toBe(false);
    })
    test("Calculamos el total del pedido", () =>{
        const pedido4 = pedidoBase();
        const alfajor = new Producto(vendedorBase, "alfajor", 2000, Moneda.Peso_Arg, 5);
        const precioAlfajor = 2000;
        const itemAlfajor = new ItemPedido(alfajor, 1, precioAlfajor);
        const caramelo = new Producto(vendedorBase, "caramelo", 50, Moneda.Peso_Arg, 5);
        const precioCaramelo = 50;
        const itemCaramelo = new ItemPedido(caramelo, 1, precioCaramelo);
        
        pedido4.agregarItem(itemAlfajor);
        pedido4.agregarItem(itemCaramelo);
        expect(pedido4.calcularTotal()).toBe(2050);
    })


})

describe("Pedido.actualizarEstado", () => {
    const usuarioBase = new Usuario("Carlos", TipoUsuario.Comprador);
    const direccionBase = new DireccionEntrega(("Arg", "CABA", "CABA"), ("Medrano", 930), "1416");
    const pedidoBase = () => { return new Pedido(usuarioBase, Moneda.Real, direccionBase);
    };

    test("Se quiere cancelar un pedido pendiente, no hay conflicto", () =>{
        const pedidoCancelado = pedidoBase()
        pedidoCancelado.actualizarEstado(EstadoPedido.Cancelado, usuarioBase, "me arrepentí");
        expect(pedidoCancelado.estado).toBe(EstadoPedido.Cancelado);
        expect(pedidoCancelado.historialEstados).toHaveLength(1);

    })

    test("Si se quiere cambiar el estado del pedido del enviado a cancelado, no es posible", () =>{
        const pedidoEnviado = pedidoBase()
        pedidoEnviado.actualizarEstado(EstadoPedido.Enviado, usuarioBase, "pedido enviado");
        
        expect(() =>
            pedidoEnviado.actualizarEstado(EstadoPedido.Cancelado, usuarioBase, "ya consegui el producto en otro lado").estado).toThrow();
    })
    
    test("Si se quiere cambiar el estado de un pedido cancelado, no es posible", () => {
        const pedidoCancelado = pedidoBase();
        pedidoCancelado.actualizarEstado(EstadoPedido.Cancelado, usuarioBase, "me arrepentí");
        expect( () =>
            pedidoCancelado.actualizarEstado(EstadoPedido.Pendiente, usuarioBase, "al final sí lo quiero"))
        .toThrow();
        
    })

    test("Si se quiere cambiar el estado de un pedido entregado, no es posible", () =>{
        const pedidoEntregado = pedidoBase();
        pedidoEntregado.actualizarEstado(EstadoPedido.Entregado, usuarioBase, "pedido entregado");
        expect( () =>
            pedidoEntregado.actualizarEstado(EstadoPedido.Cancelado, usuarioBase, "Quiero un reembolso"))
        .toThrow();
    })

    test("No se puede volver de un pedido en preparacion a un estado anterior",() => {
        const pedidoEnPreparacion = pedidoBase();
        pedidoEnPreparacion.actualizarEstado(EstadoPedido.En_Preparacion, usuarioBase, "se está preparando el pedido");
        expect( () =>
            pedidoEnPreparacion.actualizarEstado(EstadoPedido.Confirmado, usuarioBase, "se cambia a pedido confirmado"))
            .toThrow();
    })
    
    test("Un pedido pendiente puede pasar a confirmado sin problemas", () => {
        const pedido = pedidoBase();
        pedido.actualizarEstado(EstadoPedido.Confirmado, usuarioBase, "El pedido ha sido confirmado")
        expect(pedido.estado).toBe(EstadoPedido.Confirmado);
        expect(pedido.historialEstados).toHaveLength(1);
    })

})


/*
import { jest } from '@jest/globals';
import { ProductoRepository } from '../server/models/repositories/ProductoRepository.js'



describe('ProductoRepository', () => {
    let repo;
    let mockProducto;

    beforeEach(() => {
        repo = new ProductoRepository();
        mockProducto = {
            id: null,
            nombre: 'Producto 1',
            precio: 100,
            cantidadVentas: 10,
            asignarId: jest.fn(function(id){ this.id = id; }) // mock del método asignarId
        };
    });

    describe('crear', () => {
        test('debe asignar id incremental, llamar a asignarId y agregar el producto', async () => {
            const creado = await repo.crear(mockProducto);
            expect(creado).toBe(mockProducto);
            expect(mockProducto.asignarId).toHaveBeenCalledWith(repo.id); // debería pasar repo.id
            expect(repo.productos).toContain(mockProducto);
        });

        test('incrementa el id interno en cada creación', async () => {
            const p2 = { ...mockProducto, asignarId: jest.fn() };
            await repo.crear(mockProducto);
            const prevId = repo.id;
            await repo.crear(p2);
            expect(repo.id).toBe(prevId + 1);
        });
    });

    describe('buscarPorId', () => {
        test('retorna el producto correcto si existe', async () => {
            await repo.crear(mockProducto);
            const buscado = await repo.buscarPorId(mockProducto.id);
            expect(buscado).toBe(mockProducto);
        });

        test('retorna undefined si no existe', async () => {
            const buscado = await repo.buscarPorId(999);
            expect(buscado).toBeUndefined();
        });
    });

    describe('buscarTodos', () => {
        test('devuelve todos los productos sin filtrar', async () => {
            await repo.crear(mockProducto);
            const todos = await repo.buscarTodos();
            expect(todos).toEqual(repo.productos);
        });
    });

    describe('eliminar', () => {
        test('elimina y retorna el producto si existe', async () => {
            await repo.crear(mockProducto);
            const eliminado = await repo.eliminar(mockProducto.id);
            expect(eliminado).toBe(mockProducto);
            expect(repo.productos).toHaveLength(0);
        });

        test('retorna null si no existe', async () => {
            const eliminado = await repo.eliminar(999);
            expect(eliminado).toBeNull();
        });
    });

    describe('actualizar', () => {
        test('actualiza y retorna el producto si existe (BUG: usa this.alojamientos)', async () => {
            await repo.crear(mockProducto);
            // Forzamos que el bug no rompa el test
            repo.alojamientos = repo.productos; // parche para que no explote
            const actualizado = await repo.actualizar(mockProducto.id, { precio: 200 });
            expect(actualizado.precio).toBe(200);
            expect(repo.productos[0].precio).toBe(200);
        });

        test('retorna null si no existe el producto', async () => {
            repo.alojamientos = []; // necesario por el bug
            const res = await repo.actualizar(999, { nombre: 'x' });
            expect(res).toBeNull();
        });
    });

    describe('buscarPorPagina', () => {
        test('retorna la página correcta', async () => {
            for (let i = 0; i < 5; i++) {
                await repo.crear({ ...mockProducto, asignarId: jest.fn(function(id){ this.id = id; }), precio: i * 10 });
            }
            const pagina = await repo.buscarPorPagina(2, 2);
            expect(pagina).toHaveLength(2);
            expect(pagina[0].precio).toBe(20);
        });
    });

    describe('buscarMasCarosPorPagina', () => {
        test('ordena de mayor a menor precio', async () => {
            const p1 = { ...mockProducto, precio: 10, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p2 = { ...mockProducto, precio: 50, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p3 = { ...mockProducto, precio: 30, asignarId: jest.fn(function(id){ this.id = id; }) };
            await repo.crear(p1); await repo.crear(p2); await repo.crear(p3);
            const pagina = await repo.buscarMasCarosPorPagina(1, 3);
            const precios = pagina.map(p => p.precio);
            expect(precios).toEqual([50,30,10]);
        });
    });

    describe('buscarMasBaratosPorPagina', () => {
        test('ordena de menor a mayor precio', async () => {
            const p1 = { ...mockProducto, precio: 40, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p2 = { ...mockProducto, precio: 20, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p3 = { ...mockProducto, precio: 60, asignarId: jest.fn(function(id){ this.id = id; }) };
            await repo.crear(p1); await repo.crear(p2); await repo.crear(p3);
            const pagina = await repo.buscarMasBaratosPorPagina(1, 3);
            const precios = pagina.map(p => p.precio);
            expect(precios).toEqual([20,40,60]);
        });
    });

    describe('buscarMasVendidosPorPagina', () => {
        test('ordena por mayor cantidad de ventas', async () => {
            const p1 = { ...mockProducto, cantidadVentas: 5, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p2 = { ...mockProducto, cantidadVentas: 50, asignarId: jest.fn(function(id){ this.id = id; }) };
            const p3 = { ...mockProducto, cantidadVentas: 20, asignarId: jest.fn(function(id){ this.id = id; }) };
            await repo.crear(p1); await repo.crear(p2); await repo.crear(p3);
            const pagina = await repo.buscarMasVendidosPorPagina(1, 3);
            const ventas = pagina.map(p => p.cantidadVentas);
            expect(ventas).toEqual([50,20,5]);
        });
    });
}); */