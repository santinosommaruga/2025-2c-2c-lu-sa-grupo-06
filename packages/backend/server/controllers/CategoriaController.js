import { z } from "zod";
import { CategoriaService } from "../services/CategoriaService.js";
import express from "express";
import { id } from "zod/locales";

export class CategoriaController{
    constructor(CategoriaService){
        this.CategoriaService = CategoriaService;
    }

    async obtenerCategorias(req, res) {
        const categorias = await this.CategoriaService.obtenerCategorias();
        res.status(200).json({ data: categorias.map(categoria => ({
            id: categoria.id,
            nombre: categoria.nombre
        }))});
    }

    async obtenerCategoriaPorId(req, res) {
        const categoriaId = req.params.id;
        const categoria = await this.CategoriaService.obtenerCategoriaPorId(categoriaId);
        if (!categoria) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        res.status(200).json({ data: {
            id: categoria.id,
            nombre: categoria.nombre
        }});
    }

    async crearCategoria(req, res) {
        const nombreCategoria = req.body.nombre;
        const nuevaCategoria = await this.CategoriaService.crearCategoria(nombreCategoria);
        res.status(201).json({ data: nuevaCategoria });
    }
}