import { Usuario } from "../entities/Usuario.js";
import { UsuarioModel } from "../schemas/UsuarioSchema.js"
import mongoose from 'mongoose';

export class UsuarioRepository{
    constructor(){
        this.model = UsuarioModel
    }

    async buscarPorId(id){
        return this.model.findById(id);
    }

    async guardar(usuario) {
        const nuevoUsuario = new this.model(usuario);
        return await nuevoUsuario.save();
    }

    async findByEmail(email) {
        return await this.model.findOne({ email });
    }

    async actualizar(idUsuario, datosActualizados) {
        return await this.model.findByIdAndUpdate(idUsuario, datosActualizados, { new: true });
    }
}