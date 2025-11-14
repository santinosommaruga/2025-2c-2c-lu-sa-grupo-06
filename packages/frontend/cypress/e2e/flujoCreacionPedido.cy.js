describe('Flujo creacion pedido', () => {
  it('Flujo creacion pedido', () => {
    cy.visit('http://localhost:3000')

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
    cy.wait(3000);


    //Se verifica que se haya sesiado inicion
    botonPersona.click();
    cy.url().should('include', '/perfil')
    const botonInicio = cy.get(
      ".top-bar-left a"
    );
    cy.wait(1500);
    botonInicio.click();
    cy.wait(3000);

    //Se va a la pagina de los productos
    const botonCategoria1 = cy.get(
      ".nav-links li:nth-child(6) a"
    );
    botonCategoria1.click();
    cy.wait(3000);

    //Se agrega el producto al carrito y se le aumenta la cantidad
    const botonVerDetalle1 = cy.get(
      ".carousel-card:nth-child(1) .producto-card .producto-info .ver-detalles-container .ver-detalles a"
    );
    botonVerDetalle1.click();
    cy.wait(2000);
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
    const botonCategoria2 = cy.get(
      ".nav-links li:nth-child(6) a"
    )
    cy.wait(3000);

    botonCategoria2.click();
    const botonVerDetalle2 = cy.get(
      ".carousel-card:nth-child(2) .producto-card .producto-info .ver-detalles-container .ver-detalles a"
    );
    cy.wait(1500);
    botonVerDetalle2.click();
    cy.wait(2000);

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
    cy.wait(1500);
    botonCarrito.click();

    cy.get(
      ".cart-content .cart-item:nth-child(1) .cart-item-info h4"
    ).should('have.text', 'Auriculares Bluetooth JBL Tune 510BT');
    cy.get(
      ".cart-content .cart-item:nth-child(2) .cart-item-info h4"
    ).should('have.text', 'Auriculares Sony WH-CH520');
    
    cy.get(
      ".cart-summary h3"
    ).should('contain.text', '93.500');

    const botonFinalizarCompra = cy.get(
      ".btn-confirm"
    );
    cy.wait(1500);

    botonFinalizarCompra.click();
    const botonCerrarCarrito = cy.get(
      ".cart-header .close-btn"
    );
    cy.wait(1500);
    botonCerrarCarrito.click();

    //Se completan los datos del pedido
    cy.get("input[placeholder='Pais']").type("Argentina");
    cy.get("input[placeholder='Provincia']").type("Buenos Aires");
    cy.get("input[placeholder='Ciudad']").type("Bahia Blanca");
    cy.get("input[placeholder='Dirección (Calle)']").type("Zapiola");
    cy.get("input[placeholder='Numero (Altura)']").type("1530");
    cy.get("input[placeholder='Piso / Departamento (Opcional)']").type("5A");
    cy.get("input[placeholder='Código Postal']").type("D8000");

    cy.wait(1500);

    const botonConfirmarCompra = cy.get(
      ".actions button:nth-child(2)"
    )
    botonConfirmarCompra.click();
    cy.wait(2000);

    const botonCerrarPopUp = cy.get(
      ".pop-up form button"
    )

    botonCerrarPopUp.click();

    cy.wait(3000);

    botonPersona.click();
    const botonCerrarSesion = cy.get(
      ".perfil-logout-btn"
    )
    cy.wait(3000);
    botonCerrarSesion.click();
    cy.wait(3000);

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
    cy.wait(3000);


    //Se verifica que se haya sesiado inicion
    botonPersona.click();
    cy.url().should('include', '/perfil')
    cy.wait(3000);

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
      ".notificaciones-list .notificacion-item:nth-child(1) .notificacion-content p"
    ).should('have.text', 'El pedido está pendiente. Comprador: Cristian Perez, Productos: Auriculares Bluetooth JBL Tune 510BT, Auriculares Sony WH-CH520, Precio: 93500, Dirección: Zapiola 1530 , Bahia Blanca, Buenos Aires, Argentina.')


  })
})