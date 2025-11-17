import { expect, jest } from "@jest/globals";
import { ProductoService } from "../server/services/ProductoService.js";

describe("ProductoService.crearProducto", () => {

    const mockProductoRepository = {
        guardar: jest.fn(),
    };
    const mockUsuarioRepository = {
        buscarPorId: jest.fn(),
    };

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

    test("Crea un producto correctamente", async () => {
        const vendedorId = "68e2ac92ca304178cdbb60c9";
        const mockVendedor = { id: vendedorId, tipo: "VENDEDOR" };

        const nuevoProductoJSON = {
            vendedor: mockVendedor,
            titulo: "Camiseta",
            precio: 2000,
            moneda: "ARS",
            stock: 5,
        };

        const mockProductoGuardado = {
            id: "abc123",
            ...nuevoProductoJSON,
            vendedor: mockVendedor,
        };

       // mockUsuarioRepository.buscarPorId.mockResolvedValue(vendedorId);
        mockProductoRepository.guardar.mockResolvedValue(mockProductoGuardado);

        const resultado = await productoService.crearProducto(nuevoProductoJSON, mockVendedor, {});

       // expect(mockUsuarioRepository.buscarPorId).toHaveBeenCalledWith(vendedorId);
        expect(mockProductoRepository.guardar).toHaveBeenCalled();
        expect(resultado).toEqual(mockProductoGuardado);
    });

   /* test("Error al crear producto con vendedor inexistente", async () => {
        const nuevoProductoJSON = {
            vendedor: "idInvalido",
            titulo: "Producto",
            precio: 1000,
            moneda: "ARS",
            stock: 2,
        };

        //mockUsuarioRepository.buscarPorId.mockResolvedValue(null);

        await expect(productoService.crearProducto(nuevoProductoJSON, null, {}))
            .rejects
            .toThrow("El vendedor con id idInvalido no existe o no es un vendedor");
    });*/

    test("Error al crear producto con vendedor que no es de tipo VENDEDOR", async () => {
        const mockUsuario = { id: "123", tipo: "COMPRADOR" };
        const nuevoProductoJSON = {
            vendedor: mockUsuario,
            titulo: "Producto",
            precio: 1000,
            moneda: "ARS",
            stock: 2,
        };

       // mockUsuarioRepository.buscarPorId.mockResolvedValue(mockUsuario.id);

        await expect(productoService.crearProducto(nuevoProductoJSON, mockUsuario, {}))
            .rejects
            .toThrow("No sos un vendedor registrado");
    });
});

describe("ProductoService.borrarProducto", () => {

    const mockVendedor = { id: "123", tipo: "VENDEDOR" };

    const mockProductoRepository = {
        buscarPorId: jest.fn(),
        eliminar: jest.fn(),
    };
    const mockUsuarioRepository = {};

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

   /* test("Borra un producto existente correctamente", async () => {
        const idProducto = "abc123";
        mockProductoRepository.buscarPorId.mockResolvedValue({ id: idProducto });
        mockProductoRepository.eliminar.mockResolvedValue();

        await productoService.borrarProducto(idProducto, mockVendedor);

        expect(mockProductoRepository.buscarPorId).toHaveBeenCalledWith(idProducto);
        expect(mockProductoRepository.eliminar).toHaveBeenCalledWith(idProducto);
    });*/

    /*test("Error al borrar un producto inexistente", async () => {
        const idProducto = "noExiste";
        mockProductoRepository.buscarPorId.mockResolvedValue(null);

        await expect(productoService.borrarProducto(idProducto, mockVendedor))
            .rejects
            .toThrow(`No existe un producto con id: ${idProducto}`);
    });*/
});

describe("ProductoService.actualizarProducto", () => {

     const mockVendedor = { id: "123", tipo: "VENDEDOR" };

    const mockProductoRepository = {
        buscarPorId: jest.fn(),
        actualizar: jest.fn(),
    };
    const mockUsuarioRepository = {};

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

   /* test("Actualiza correctamente un producto existente", async () => {
        const idProducto = "abc123";
        const productoExistente = { id: idProducto, titulo: "Camiseta" };
        const productoModificado = { titulo: "Camiseta Actualizada" };

        mockProductoRepository.buscarPorId.mockResolvedValue(productoExistente);
        mockProductoRepository.actualizar.mockResolvedValue(productoModificado);

        const resultado = await productoService.actualizarProducto(idProducto, productoModificado, mockVendedor);

        expect(mockProductoRepository.buscarPorId).toHaveBeenCalledWith(idProducto);
        expect(mockProductoRepository.actualizar).toHaveBeenCalledWith(productoModificado, idProducto);
        expect(resultado).toEqual(productoModificado);
    });

    test("Error al actualizar un producto inexistente", async () => {
        const idProducto = "noExiste";
        mockProductoRepository.buscarPorId.mockResolvedValue(null);

        await expect(productoService.actualizarProducto(idProducto, {}, mockVendedor))
            .rejects
            .toThrow(`No existe un producto con id: ${idProducto}`);
    });*/
});

describe("ProductoService.buscarPorId", () => {

    const mockProductoRepository = {
        buscarPorId: jest.fn(),
    };
    const mockUsuarioRepository = {};

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

    test("Busca producto por ID correctamente", async () => {
        const idProducto = "abc123";
        const mockProducto = { id: idProducto, titulo: "Camiseta" };

        mockProductoRepository.buscarPorId.mockResolvedValue(mockProducto);

        const resultado = await productoService.buscarPorId(idProducto);

        expect(mockProductoRepository.buscarPorId).toHaveBeenCalledWith(idProducto);
        expect(resultado).toEqual(mockProducto);
    });
});

describe("ProductoService.buscarTodos", () => {

    const mockProductoRepository = {
        buscarPorPagina: jest.fn(),
        contarTodos: jest.fn(),
    };
    const mockUsuarioRepository = {};

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

    test("Devuelve productos paginados correctamente", async () => {
        const sampleProductos = [
            { id: "1", titulo: "Prod1" },
            { id: "2", titulo: "Prod2" }
        ];

        mockProductoRepository.buscarPorPagina.mockResolvedValue(sampleProductos);
        mockProductoRepository.contarTodos.mockResolvedValue(4);

        const resultado = await productoService.buscarTodos(1, 2, {}, {});

        expect(mockProductoRepository.buscarPorPagina).toHaveBeenCalledWith(1, 2, {}, {});
        expect(mockProductoRepository.contarTodos).toHaveBeenCalledWith({});
        expect(resultado).toEqual({
            pagina: 1,
            perPage: 2,
            total: 4,
            totalPaginas: 2,
            data: sampleProductos,
        });
    });
});

describe("ProductoService.reducirStock", () => {

    const mockProductoRepository = {
        buscarPorId: jest.fn(),
        actualizar: jest.fn(),
    };
    const mockUsuarioRepository = {};

    const productoService = new ProductoService(mockProductoRepository, mockUsuarioRepository);

    test("Reduce correctamente el stock del producto", async () => {
        const idProducto = "abc123";
        const mockProducto = {
            id: idProducto,
            stock: 10,
            reducirStock: jest.fn(),
        };

        mockProductoRepository.buscarPorId.mockResolvedValue(mockProducto);
        mockProductoRepository.actualizar.mockResolvedValue();

        await productoService.reducirStock(idProducto, 2);

        expect(mockProductoRepository.buscarPorId).toHaveBeenCalledWith(idProducto);
        expect(mockProducto.reducirStock).toHaveBeenCalledWith(2);
        expect(mockProductoRepository.actualizar).toHaveBeenCalledWith(mockProducto, idProducto);
    });
});
