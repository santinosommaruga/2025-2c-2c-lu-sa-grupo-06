import{ Usuario } from "../usuario.js";
import{ TipoUsuario, Moneda } from "../enum.js";
import{ Categoria } from "./categoriaProducto.js";

export class Producto {
	
	constructor(vendedor, titulo, /*descripcion, */precio, moneda, stock) {
		this.id = null;
		this.vendedor = vendedor; // Usuario 
		this.titulo = titulo;
		this.descripcion = null;
		this.categorias = [];  // List <Categoria>
		this.precio = precio;
		this.moneda = moneda; // Moneda
		this.stock = stock;
		this.fotos = []; // Lista de String
		this.activo = true; // Cuando se instancia, el producto esta activo por defecto
		this.cantidadVentas = 0;
	}
    
    obtenerPrecio(){ return this.precio }

    estaDisponible(cantidad) { return this.stock >= cantidad }

	aumentarStock(cantidad) { this.stock += cantidad }

	agregarFoto(foto){ this.fotos.push(foto) }

	agregarCategoria(categoria){ this.categorias.push(categoria) }

	agregarDescripcion(descripcion){ this.descripcion = descripcion }

	aumentarVentas(cantidad){ this.cantidadVentas += cantidad }

	reducirStock(cantidad) {
		if (this.stock >= cantidad) {
			this.stock -= cantidad;
		} else {
			throw new Error('Stock insuficiente');
		}
	}


	asignarId(id){
		this.id = id
	}
}



