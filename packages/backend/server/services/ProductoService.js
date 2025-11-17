
export class ProductoService {

    constructor(ProductoRepository, UsuarioService){
        this.ProductoRepository = ProductoRepository
        this.UsuarioService = UsuarioService
    }


    async crearProducto(nuevoProductoJSON, user, fotos) {
        const vendedor = user.tipo === 'VENDEDOR';

        if (!vendedor) {
            throw new Error(`No sos un vendedor registrado`);
        }

        let rutasDeFotos = fotos || [];
    
        const datosDelProducto = {
            ...nuevoProductoJSON, 
            vendedor: user.id,   
            fotos: rutasDeFotos 
        };
        const productoGuardado = await this.ProductoRepository.guardar(datosDelProducto);

        return productoGuardado;
    }

    async borrarProducto(id, user){
        const producto = await this.ProductoRepository.buscarPorId(id);

        const esAdmin = user.tipo === 'ADMIN';
        const esElDueño = producto.vendedor._id.toString() === user.id;
        

        if (!esAdmin && !esElDueño) {
            const error = new Error('No tienes permisos para realizar esta acción');
            error.statusCode = 403; 
            throw error;
        }

        if(!producto){
            throw new Error (`No existe un producto con id: ${id}`)
        } else{
            this.ProductoRepository.eliminar(id);
        }   
    }

    async actualizarProducto(id, datosActualizados, user){
        const producto = await this.ProductoRepository.buscarPorId(id);

        const esAdmin = user.tipo === 'ADMIN';
        const esElDueño = producto.vendedor._id.toString() === user.id;

        if (!esAdmin && !esElDueño) {
            const error = new Error('No tienes permisos para realizar esta acción');
            error.statusCode = 403;
            throw error;
        }

        const datosParaActualizar = {
            ...datosActualizados
        };

        if(!producto){
            throw new Error (`No existe un producto con id: ${id}`)
        } else{
            const productoModificado = this.ProductoRepository.actualizar(datosParaActualizar, id);
            return productoModificado
        } 
    }

    async buscarPorId(idProducto){
        return await this.ProductoRepository.buscarPorId(idProducto);
    }

    async buscarPorVendedor(idVendedor){
        return await this.ProductoRepository.buscarPorVendedor(idVendedor);
    }

    async buscarTodos(page, limit, filtros = {}, orden){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarPorPagina(numeroPagina, elementosXPagina, filtros, orden);

        return this.jsonADevolver(productos, numeroPagina, elementosXPagina, filtros);
    }

    async reducirStock(idProducto, cantidad){
        const producto = await this.ProductoRepository.buscarPorId(idProducto);
        producto.reducirStock(cantidad);
        this.ProductoRepository.actualizar(producto, idProducto);
    }

    async jsonADevolver(productos, numeroPagina, elementosXPagina, filtros){
        
        const total = await this.ProductoRepository.contarTodos(filtros);
        const totalPaginas = Math.ceil(total / elementosXPagina);

        return {
            pagina: numeroPagina,
            perPage: elementosXPagina,
            total: total,
            totalPaginas: totalPaginas,
            data: productos,
        };
    }
    
    

}