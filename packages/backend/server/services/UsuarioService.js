import {UsuarioRepository} from "../models/repositories/UsuarioRepository.js"
import bcrypt from 'bcryptjs';

export class UsuarioService{
    constructor(UsuarioRepository){
        this.UsuarioRepository = UsuarioRepository;
    }

    async buscarPorId(idUsuario){
        return await this.UsuarioRepository.buscarPorId(idUsuario);
    }

    async findUserByEmail(email) {
        return await this.UsuarioRepository.findByEmail(email);
    }

    async createUser({ nombre, email, telefono, password, tipo }){
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const nuevoUsuario = { nombre, email, telefono, password: hashedPassword, tipo };
        return await this.UsuarioRepository.guardar(nuevoUsuario);
    }

    async actualizarUsuario(idUsuario, datosActualizados) {
        return await this.UsuarioRepository.actualizar(idUsuario, datosActualizados);
    }
}