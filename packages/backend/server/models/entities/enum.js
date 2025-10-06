export const TipoUsuario = Object.freeze({
  Comprador: "COMPRADOR",
  Vendedor: "VENDEDOR",
  Admin: "ADMIN"
});

export const Moneda = Object.freeze({
  Peso_Arg: "PESO_ARG",
  Dolar_Usa: "DOLAR_USA",
  Real: "REAL"
});

export const EstadoPedido = Object.freeze({
  Pendiente: "PENDIENTE",
  Confirmado: "CONFIRMADO",
  En_Preparacion: "EN_PREPARACION",
  Enviado: "ENVIADO", 
  Entregado: "ENTREGADO", 
  Cancelado: "CANCELADO"
});


export const estados = [
            EstadoPedido.Pendiente,
            EstadoPedido.Confirmado,
            EstadoPedido.En_Preparacion,
            EstadoPedido.Enviado,
            EstadoPedido.Entregado,
            EstadoPedido.Cancelado
        ];