
export class DireccionEntrega{
    constructor(calle, altura, codigoPostal, ciudad, provincia, pais, coordenadas) {
        this.calle = calle; 
        this.altura = altura;
        this.codigoPostal = codigoPostal;
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
        this.coordenadas = coordenadas;  // { lat, lon }
    }

    obtenerDireccion(){ return this.calle + " " + this.altura + " " + ((this.piso  + this.departamento) || "") + ", " + this.ciudad + ", " + this.pais }
}

