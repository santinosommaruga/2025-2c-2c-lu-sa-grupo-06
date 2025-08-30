
export class Notificacion{
    constructor({id, usuarioDestino, mensaje, fechaAlta, leida = false, fechaLeida}) {
        this.id = id;
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = fechaAlta;
        this.leida = leida;
        this.fechaLeida = fechaLeida;
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date();
    }
}


export class FactoryNotificacion{

    crearSegunEstadoPedido(estadoPedido){
        return
    }

    crearSegunPedido(){
        return
    }
}