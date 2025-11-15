
export class DireccionEntrega{
    constructor(ubicacion, calle, codigoPostal, piso, departamento) {
        this.ubicacion = ubicacion
        this.calle = calle
        this.codigoPostal = codigoPostal;        
        //this.coordenadas = coordenadas;  // { lat, lon }
        this.piso = piso || null;
        this.departamento = departamento || null;
    }

    agregarPiso(piso){
        this.piso = piso;
    }

    agregarDepartamento(departamento){
        this.departamento = departamento;
    }

    obtenerDireccion(){ return this.calle.calle + " " + this.calle.altura + " " + ((this.piso  + this.departamento) || "") + ", " + this.ubicacion.ciudad + ", "  + this.ubicacion.provincia + ", " + this.ubicacion.pais }
}

