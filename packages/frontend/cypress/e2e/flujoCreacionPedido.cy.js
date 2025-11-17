describe('Flujo creacion pedido', () => {
  it('Flujo creacion pedido', () => {
    cy.visit('https://mellow-horse-efbc39.netlify.app/')

    // Se loguea el comprador
    cy.wait(3000);
    const botonPersona = cy.get(
      ".usuario .icon-link"
    );
    botonPersona.click();

    cy.get(
      "input[type='email']"
    ).type('cristian@gmail.com');
    cy.get(
      "input[type='password']"
    ).type('cris123');

    const botonEntrar = cy.get(
      ".login-button"
    );
    cy.wait(1500);
    botonEntrar.click();
    cy.wait(4000);


    //Se verifica que se haya sesiado inicion
    botonPersona.click();
    cy.wait(4000);

    cy.url().should('include', '/perfil')
    const botonInicio = cy.get(
      ".top-bar-left a"
    );
    cy.get(".datos-item").should('contain.text', 'Cristian Perez');

    
    botonInicio.click();
    cy.wait(4000);

    //Se va a la pagina de los productos
    const botonCategoria1 = cy.get(
      ".nav-links li:nth-child(5) a"
    );
    botonCategoria1.click();
    cy.url().should('include', '/busqueda-productos?categoria=electr%C3%B3nica%20/%20audio');

    cy.wait(3000);

    //Se agrega el producto al carrito y se le aumenta la cantidad
    const botonVerDetalle1 = cy.get(
      ".carousel-card:nth-child(1) .producto-card .producto-info .ver-detalles-container .ver-detalles a"
    );
    botonVerDetalle1.click();
    cy.wait(3500);
    const botonAumentarCantidad = cy.get(
      ".MuiButtonGroup-root button:nth-child(3)"
    );
    botonAumentarCantidad.click();
    
    cy.wait(1500);

    const botonAgregarAlCarrito = cy.get(
      ".agregar-carrito-btn"
    )
    botonAgregarAlCarrito.click();
    cy.wait(1000);
    cy.get(".pop-up").should("be.visible");
    const botonCerrar = cy.get(
      ".agregar-container .btn-cerrar"
    );
    cy.wait(1500);
    botonCerrar.click();
    cy.wait(1500);

    //Se va agregar otro producto de otra categoria del mismo vendedor
    botonInicio.click();
    cy.wait(4000);

    const botonCategoria2 = cy.get(
      ".nav-links li:nth-child(4) a"
    )

    botonCategoria2.click();
    cy.url().should('include', '/busqueda-productos?categoria=telefonos');

    const botonVerDetalle2 = cy.get(
      ".carousel-card:nth-child(1) .producto-card .producto-info .ver-detalles-container .ver-detalles a"
    );
    cy.wait(4000);
    botonVerDetalle2.click();
    cy.wait(3000);

    const botonAgregarAlCarrito2 = cy.get(
      ".agregar-carrito-btn"
    )
    botonAgregarAlCarrito2.click();
    cy.wait(1000);
    cy.get(".pop-up").should("be.visible");
    const botonCerrar2 = cy.get(
      ".agregar-container .btn-cerrar"
    );
    botonCerrar2.click();

    //Se va al carrito para finalizar la compra
    const botonCarrito = cy.get(
      ".carrito a"
    );
    cy.wait(2500);
    botonCarrito.click();

    cy.get(
      ".cart-content .cart-item:nth-child(1) .cart-item-info h4"
    ).should('have.text', 'Auriculares Sony WH-CH520');
    cy.get(
      ".cart-content .cart-item:nth-child(2) .cart-item-info h4"
    ).should('have.text', 'iPhone 17 pro max');
    
    cy.get(
      ".cart-summary h3"
    ).should('contain.text', '3.511.845,00');

    const botonFinalizarCompra = cy.get(
      ".btn-confirm"
    );
    cy.wait(4000);

    botonFinalizarCompra.click();
    const botonCerrarCarrito = cy.get(
      ".cart-header .close-btn"
    );
    botonCerrarCarrito.click();

    //Se completan los datos del pedido
    cy.get("input[placeholder='Pais']").type("Argentina");
    cy.get("input[placeholder='Provincia']").type("Buenos Aires");
    cy.get("input[placeholder='Ciudad']").type("Bahia Blanca");
    cy.get("input[placeholder='Dirección (Calle)']").type("Zapiola");
    cy.get("input[placeholder='Numero (Altura)']").type("1530");
    cy.get("input[placeholder='Piso (Opcional)']").type("5");
    cy.get("input[placeholder='Departamento letra (Opcional)']").type("A");
    cy.get("input[placeholder='Código Postal']").type("8000");

    cy.wait(1500);

    const botonConfirmarCompra = cy.get(
      ".actions button:nth-child(2)"
    )
    botonConfirmarCompra.click();
    cy.wait(3500);

    const botonCerrarPopUp = cy.get(
      ".pop-up form button"
    )

    botonCerrarPopUp.click();

    cy.wait(3000);

    botonPersona.click();
    const botonCerrarSesion = cy.get(
      ".perfil-logout-btn"
    )
    cy.wait(4000);
    botonCerrarSesion.click();
    cy.wait(4000);

    //Se loguea el vendedor
    botonPersona.click();

    cy.get(
      "input[type='email']"
    ).type('pedro@gmail.com');
    cy.get(
      "input[type='password']"
    ).type('pedro123');

    const botonEntrar2 = cy.get(
      ".login-button"
    );
    cy.wait(3000);
    botonEntrar2.click();
    cy.wait(4000);


    //Se verifica que se haya sesiado inicion
    botonPersona.click();
    cy.wait(3000);

    cy.url().should('include', '/perfil')
    cy.get(".datos-item").should('contain.text', 'Pedro Perez');


    const botonHistorial = cy.get(
      ".perfil-link:nth-child(2)"
    );
    botonHistorial.click();
    const botonNotificaciones = cy.get(
      ".notificaciones a svg"
    )
    cy.wait(3000);
    botonNotificaciones.click();

    cy.get(
      ".filtro-select"
    ).select("noLeidas");
    cy.wait(3000);

    cy.get(
      ".notificaciones-list .notificacion-item:last-child .notificacion-content p"
    ).should('have.text', 'El pedido está pendiente. Comprador: Cristian Perez, Productos: Auriculares Sony WH-CH520, iPhone 17 pro max, Precio: 3511845, Dirección: Zapiola 1530 5A, Bahia Blanca, Buenos Aires, Argentina.')

    cy.wait(2000);

    const botonCerrarNotificaciones = cy.get(
      ".notificaciones-header .close-btn"
    );

    botonCerrarNotificaciones.click();

    const verDetallePedidoHistorial = cy.get(
      ".pedido-card-resumen:last-child .card-actions .btn-ver-detalle"
    );

    verDetallePedidoHistorial.click();


    cy.get(
      ".detalle-info-card"
    ).should('contain.text', '3511845.00');

    cy.get(
      ".detalle-items-timeline-card .detalle-items-lista"
    ).should('contain.text', 'Auriculares Sony WH-CH520');

    cy.get(
      ".detalle-items-timeline-card .detalle-items-lista"
    ).should('contain.text', 'iPhone 17 pro max');

  })
})