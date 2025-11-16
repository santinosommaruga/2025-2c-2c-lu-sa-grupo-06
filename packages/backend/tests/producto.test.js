import { Moneda, TipoUsuario } from "../server/models/entities/enum.js"
import { Producto } from "../server/models/entities/Producto/producto.js"
import { Usuario } from "../server/models/entities/usuario.js"

describe("Metodos para producto", ()=>{
    const usuarioBase = () =>{ return new Usuario("Ramon",TipoUsuario.Vendedor)};
    const productoBase = () => { return new Producto(usuarioBase, "Producto", 100, Moneda.Peso_Arg, 10)};

    test("Esta disponible el producto",() => {
        const Alfajor = productoBase();
        expect(Alfajor.estaDisponible(8)).toBe(true)
    })

    test("Reducir el stock cuando no se puede",() => {
        const Alfajor = productoBase();
        expect(()=>{Alfajor.reducirStock(11)}).toThrow()
    })
})