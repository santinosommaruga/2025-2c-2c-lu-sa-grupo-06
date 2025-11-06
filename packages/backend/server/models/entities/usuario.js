export class Usuario {
    constructor(/*id,*/nombre,tipo) {

        this.id = null;/*id;*/
        this.nombre = nombre;
        this.email = null;
        this.telefono = null;
        this.password = null;
        this.tipo = tipo;
        this.fechaAlta = new Date();
    }
    
    obtenerNombre(){ return this.nombre }

    static esEmailValido(email) { return typeof email === "string" && email.includes("@") && email.includes("."); } // Validación: contiene "@" y "."

    static esTelefonoValido(telefono){ return typeof telefono === "string" && telefono.length == 10 }

    agregarTelefono(telefono){ 
        if (!Usuario.esTelefonoValido(telefono)) {
            throw new Error(`El telefono "${telefono}" no es válido`);
        }
        this.telefono = telefono 
    }

    agregarEmail(email){
        if (!Usuario.esEmailValido(email)) {
            throw new Error(`El email "${email}" no es válido`);
        }
        this.email = email;
    }
    
}

