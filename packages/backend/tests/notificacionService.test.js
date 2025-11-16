import { expect, jest } from "@jest/globals";
import { NotificacionService } from "../server/services/NotificacionService.js";
import { TipoUsuario } from "../server/models/entities/enum.js";
import { Usuario } from "../server/models/entities/usuario.js";
import { Notificacion } from "../server/models/entities/Notificacion/notificacion.js";

describe("NotificacionService.enviarNotificacion", () => {

    const mockRepoNotificacion = {
        save: jest.fn()
    };

    const mockFactoryNotificacion = {
        crearSegunPedido: jest.fn()
    };

    const notificacionService = new NotificacionService(mockRepoNotificacion, mockFactoryNotificacion);
    const usuarioEjemplo = new Usuario("Carlos", TipoUsuario.Comprador);

    test("crea y guarda una notificación a partir de un pedido", async () => {
        const mockPedido = {
             id: 123,
             comprador: usuarioEjemplo,
        };

        const notificacion = new Notificacion(usuarioEjemplo, "pedido");

        mockFactoryNotificacion.crearSegunPedido.mockReturnValue(notificacion);
        mockRepoNotificacion.save.mockResolvedValue();

        await notificacionService.enviarNotificacion(mockPedido);

        
        expect(mockFactoryNotificacion.crearSegunPedido).toHaveBeenCalledWith(mockPedido)
        expect(mockRepoNotificacion.save).toHaveBeenCalledWith(notificacion);

    })
})

describe("NotificacionService.obtenerNotificacionesDeUsuario", () => {
        const usuarioEjemplo = new Usuario()
        const mockRepoNotificacion = {
        save: jest.fn(), 
        filtrarNotificacionesLeidas: jest.fn(), 
        obtenerPorUsuarioID: jest.fn()
    };

    const mockFactoryNotificacion = {};

    const notificacionService = new NotificacionService(mockRepoNotificacion, mockFactoryNotificacion);
    
    test("Obtiene todas las notificaciones si el segundo parametro es null", async () => {
        const idUsuario = "123";
        const sampleData = [
            new Notificacion(usuarioEjemplo, "hola, bienvenido"),
            new Notificacion(usuarioEjemplo, "notificacion 1..."),
            new Notificacion(usuarioEjemplo, "notificacion 2...")
        ]
        sampleData[1].marcarComoLeida();
        mockRepoNotificacion.obtenerPorUsuarioID.mockResolvedValue(sampleData);
        
        const resultado = await notificacionService.obtenerNotificacionesDeUsuario(idUsuario, null);

        expect(mockRepoNotificacion.obtenerPorUsuarioID).toHaveBeenCalledWith(idUsuario);
        expect(resultado).toBe(sampleData);
    })

    test("Obtiene las notificaciones leidas si el segundo parametro es true", async () => {
        const idUsuario = "123";
        const sampleData = [
            new Notificacion(usuarioEjemplo, "hola, bienvenido"),
            new Notificacion(usuarioEjemplo, "notificacion sin leer 1..."), 
            new Notificacion(usuarioEjemplo, "notificacion sin leer 2..."), 
            new Notificacion(usuarioEjemplo, "notificacion sin leer 3..."),
            new Notificacion(usuarioEjemplo, "notificacion sin leer 4..."),
        ]
        sampleData[1].marcarComoLeida();
        sampleData[3].marcarComoLeida()
        mockRepoNotificacion.filtrarNotificacionesLeidas.mockResolvedValue(sampleData[1] + sampleData[3])
        
        const resultado = await notificacionService.obtenerNotificacionesDeUsuario(idUsuario, true);

        expect(mockRepoNotificacion.filtrarNotificacionesLeidas).toHaveBeenCalledWith(idUsuario, true);
        expect(resultado).toBe(sampleData[1] + sampleData[3]);
    })

    test("Obtiene las notificaciones no leidas por el usuario si el segundo parametro es false", async () => {
        const idUsuario = "123";
        const sampleData = [
            new Notificacion(usuarioEjemplo, "hola, bienvenido"),
            new Notificacion(usuarioEjemplo, "notificacion sin leer 1..."), 
            new Notificacion(usuarioEjemplo, "notificacion sin leer 2..."), 
            new Notificacion(usuarioEjemplo, "notificacion sin leer 3..."),
            new Notificacion(usuarioEjemplo, "notificacion sin leer 4..."),
        ]
        sampleData[1].marcarComoLeida();
        sampleData[3].marcarComoLeida()

        mockRepoNotificacion.filtrarNotificacionesLeidas.mockResolvedValue(sampleData[0] + sampleData[2] + sampleData[4])
        
        const resultado = await notificacionService.obtenerNotificacionesDeUsuario(idUsuario, false);

        expect(mockRepoNotificacion.filtrarNotificacionesLeidas).toHaveBeenCalledWith(idUsuario, false);
        expect(resultado).toBe(sampleData[0] + sampleData[2] + sampleData[4]);
    })
})

describe("NotificacionService.marcarComoLeida", () =>{
    
    const usuarioEjemplo = new Usuario();

    const mockRepoNotificacion = {
        obtenerPorId: jest.fn(),
        actualizar: jest.fn(),
    };

    const mockFactoryNotificacion = {};

    const notificacionService = new NotificacionService(mockRepoNotificacion, mockFactoryNotificacion);

    test("Marca como leida una notificacion correctamente", async () => {
        const idNotificacion = "123";
        const notificacion = new Notificacion(usuarioEjemplo, "notificacion de ejemplo.");

        mockRepoNotificacion.obtenerPorId.mockResolvedValue(notificacion);
        mockRepoNotificacion.actualizar.mockResolvedValue();

        const resultado = await notificacionService.marcarComoLeida(idNotificacion)
        
        expect(mockRepoNotificacion.obtenerPorId).toHaveBeenCalledWith(idNotificacion);
        expect(mockRepoNotificacion.actualizar).toHaveBeenCalledWith(idNotificacion, notificacion);
        expect(resultado.leida).toBe(true);


    })

}) 
    
