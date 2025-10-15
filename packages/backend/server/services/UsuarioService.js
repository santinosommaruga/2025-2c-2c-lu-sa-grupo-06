import {UsuarioRepository} from "../models/repositories/UsuarioRepository.js"
import {Usuario} from "../models/entities/Usuario.js"

export class UsuarioService{
    constructor(UsuarioRepository){
        this.UsuarioRepository = UsuarioRepository;
    }

    async buscarPorId(idUsuario){
        return await this.UsuarioRepository.buscarPorId(idUsuario);
    }
}