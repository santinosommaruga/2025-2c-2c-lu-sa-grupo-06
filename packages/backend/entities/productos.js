
export class Producto {
	constructor(id, vendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos, activo = true) {
		this.id = id;
		this.vendedor = vendedor; // Usuario 
		this.titulo = titulo;
		this.descripcion = descripcion;
		this.categorias = categorias; 
		this.precio = precio;
		this.moneda = moneda; // Moneda
		this.stock = stock;
		this.fotos = fotos; // Lista de String
		this.activo = activo;
	}
    
    obtenerPrecio(){
        return this.precio;
    }

    estaDisponible(cantidad) {
		return this.activo && this.stock >= cantidad;
	}

	reducirStock(cantidad) {
		if (this.stock >= cantidad) {
			this.stock -= cantidad;
		} else {
			throw new Error('Stock insuficiente');
		}
	}

	aumentarStock(cantidad) {
		this.stock += cantidad;
	}


}

export class Categoria{
    constructor({nombre}){
        this.nombre = nombre;
    }
}


