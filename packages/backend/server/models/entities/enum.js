export const TipoUsuario = Object.freeze({
  Comprador: "Comprador",
  Vendedor: "Vendedor",
  Admin: "Admin"
});

export const Moneda = Object.freeze({
  Peso_Arg: "Peso_Arg",
  Dolar_Usa: "Dolar_Usa",
  Real: "Real"
});

export const EstadoPedido = Object.freeze({
  Pendiente: "Pendiente",
  Confirmado: "Confirmado",
  En_Preparacion: "En_Preparacion",
  Enviado: "Enviado", 
  Entregado: "Entregado", 
  Cancelado: "Cancelado"
});


export const estados = [
            EstadoPedido.Pendiente,
            EstadoPedido.Confirmado,
            EstadoPedido.En_Preparacion,
            EstadoPedido.Enviado,
            EstadoPedido.Entregado,
            EstadoPedido.Cancelado
        ];