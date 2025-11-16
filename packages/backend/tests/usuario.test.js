import { jest } from "@jest/globals";
import { Usuario } from "../server/models/entities/usuario.js";
import { TipoUsuario } from "../server/models/entities/enum.js";

describe("Metodos para un Usuario", () => {
    const usuarioBase = () => {
    return new Usuario("Pepe", TipoUsuario.Comprador)};
      test("Retorna un usuario", () => {
      const Pepe = usuarioBase();
      expect(Pepe.obtenerNombre()).toBe("Pepe");
      expect(Pepe.tipo).toBe(TipoUsuario.Comprador);
      expect(Pepe.email).toBe(null);
      expect(Pepe.telefono).toBe(null);
    });
    
    test("Es mail valido", () => {
        expect(Usuario.esEmailValido("pepe123@gmail.com")).toBe(true)
    })
    test("Es mail invalido", () => {
        expect(Usuario.esEmailValido("pepe123.com")).toBe(false)
    })
    test("Es telefono valido", () => {
        expect(Usuario.esTelefonoValido("1134567891")).toBe(true)
    })
    test("Es telefono invalido", () => {
        expect(Usuario.esTelefonoValido("113456789")).toBe(false)
    })
});



 
