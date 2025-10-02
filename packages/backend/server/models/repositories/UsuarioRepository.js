import { Usuario } from "../entities/Usuario.js";

export class UsuarioRepository{
    constructor(){
        this.usuarios = [new Usuario(1,"Pedro", "COMPRADOR"), new Usuario(2,"Juan", "VENDEDOR")];
        this.nextId = 3;
    }

    async crear(usuario){
        const nuevoUsuario = new Usuario(this.nextId++, usuario.nombre, usuario.tipo);
        this.usuarios.push(nuevoUsuario);
        return nuevoUsuario;
    }

    async buscarPorId(id){
        return this.usuarios.find(usuario => usuario.id === id) || null;
    }

}