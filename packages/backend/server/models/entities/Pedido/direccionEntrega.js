
export class DireccionEntrega{
    constructor(calle, altura, codigoPostal, ciudad, provincia, pais, coordenadas) {
        this.calle = calle; 
        this.altura = altura;
        this.piso = null;
        this.departamento = null;
        this.codigoPostal = codigoPostal;
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
        this.coordenadas = coordenadas;  // { lat, lon }
    }

    agregarPiso(piso){
        this.piso = piso;
    }

    agregarDepartamento(departamento){
        this.departamento = departamento;
    }

    obtenerDireccion(){ return this.calle + " " + this.altura + " " + ((this.piso  + this.departamento) || "") + ", " + this.ciudad + ", " + this.pais }
}

