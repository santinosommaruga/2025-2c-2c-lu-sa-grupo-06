import { z } from "zod";
import express from "express";
import { id } from "zod/locales";

export class CategoriaController{
    constructor(CategoriaService){
        this.CategoriaService = CategoriaService;
    }

    async obtenerCategorias(req, res, next) {
    console.log("--- INTENTO DE GET /api/categorias ---"); 
    
    try {
        const categorias = await this.CategoriaService.obtenerCategorias();
        res.status(200).json({ data: categorias.map(categoria => ({
            id: categoria.id,
            nombre: categoria.nombre
        }))});

    } catch (error) {
        console.error("ERROR FATAL EN GET /api/categorias:", error); 
        next(error); 
    }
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