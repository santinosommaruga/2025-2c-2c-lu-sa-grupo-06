export class CambioEstadoPedido {
    constructor(fecha, estado, idPedido, usuario, motivo) {
        this.fecha = fecha;
        this.estado = estado;
        this.idPedido = idPedido;
        this.usuario = usuario;
        this.motivo = motivo;
    }
}