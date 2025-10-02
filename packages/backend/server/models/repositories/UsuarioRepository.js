import { Usuario } from "../entities/Usuario.js";
import { UsuarioModel } from "../schemas/UsuarioSchema.js"

export class UsuarioRepository{
    constructor(){
        this.model = UsuarioModel
    }

    //async crear(usuario){
   //     const nuevoUsuario = new Usuario(this.nextId++, usuario.nombre, usuario.tipo);
    //    this.usuarios.push(nuevoUsuario);
    //    return nuevoUsuario;
    //}

    async buscarPorId(id){
        return this.model.findById(id);
    }

    async guardar(usuario) {
        const nuevoUsuario = new this.model(usuario);
        return await nuevoUsuario.save();
        
    }

}