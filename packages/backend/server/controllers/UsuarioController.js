import { z } from "zod";
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { id } from "zod/locales";

export class UsuarioController {

    constructor(UsuarioService){
        this.UsuarioService = UsuarioService;
    }

    async registerUsuario(req, res) {
        try {
            const { nombre, email, telefono, password, tipo } = req.body;

            const existingUser = await this.UsuarioService.findUserByEmail(email);
            if (existingUser) {
                return res.status(400).json({ message: 'El email ya está en uso' });
            }

            const nuevoUsuario = await this.UsuarioService.createUser({ nombre, email, telefono, password, tipo });
            res.status(201).json({ message: 'Usuario registrado exitosamente', usuario: nuevoUsuario });
        } catch (error) {
            res.status(500).json({ message: 'Error al registrar usuario', error });
        }
    }

    async loginUsuario(req, res) {
        try {
            const { email, password } = req.body;
            const usuario = await this.UsuarioService.findUserByEmail(email);
            if (!usuario) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }

            const validPassword = await bcrypt.compare(password, usuario.password);
            if (!validPassword) {
                return res.status(401).json({ message: 'Credenciales incorrectas' });
            }

            const token = jwt.sign(
                { id: usuario._id, tipo: usuario.tipo},
                process.env.JWT_SECRET || 'tu_secreto_seguro',
                { expiresIn: '2h' }
            );

            res.json({ token });

        } catch (error) {
            res.status(500).json({ message: 'Error al iniciar sesión', error });
        }
    }

    async obtenerPerfil(req, res) {
        const idUsuario = req.user.id;

        try {
            const usuario = await this.UsuarioService.buscarPorId(idUsuario);
            if (!usuario) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            res.json({ usuario });
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener el perfil', error });
        }
    }

    async actualizarPerfil(req, res) {
        const idUsuario = req.user.id;
        const {nombre, email, telefono} = req.body;

        try {
            const usuario = await this.UsuarioService.buscarPorId(idUsuario);
            if (!usuario) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }

            const emailExistente = await this.UsuarioService.findUserByEmail(email);
            if (emailExistente && emailExistente._id.toString() !== idUsuario) {
                return res.status(400).json({ message: 'El email ya está en uso por otro usuario' });
            }

            const usuarioActualizado = await this.UsuarioService.actualizarUsuario(idUsuario, { nombre, email, telefono });
            res.json({ message: 'Perfil actualizado exitosamente', usuario: usuarioActualizado });
        } catch (error) {
            res.status(500).json({ message: 'Error al actualizar el perfil', error });
        }
    }
}