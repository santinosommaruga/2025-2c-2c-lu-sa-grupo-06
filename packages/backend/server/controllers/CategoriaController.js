import { z } from "zod";
import { CategoriaService } from "../services/CategoriaService.js";
import express from "express";

export class CategoriaController{
    constructor(CategoriaService){
        this.CategoriaService = CategoriaService;
    }

    async obtenerCategorias(req, res) {
        const categorias = await this.CategoriaService.obtenerCategorias();
        res.status(200).json({ data: categorias.map(categoria => ({
            nombre: categoria.nombre
        }))});
    }

    async crearCategoria(req, res) {
        const nombreCategoria = req.body.nombre;
        const nuevaCategoria = await this.CategoriaService.crearCategoria(nombreCategoria);
        res.status(201).json({ data: nuevaCategoria });
    }
}