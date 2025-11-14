const { get } = require("mongoose");

describe('Flujo busqueda productos', () => {
  it('Flujo busqueda productos', () => {
    cy.visit('http://localhost:3000')

    // Se loguea el comprador
    const botonPersona = cy.get(
      ".usuario .icon-link"
    );
    cy.wait(1500);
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
    const botonCategoria = cy.get(
      ".nav-links li:nth-child(6) a"
    );
    cy.wait(1500);
    botonCategoria.click();
    cy.url().should('include', '/busqueda-productos?categoria=electr%C3%B3nica%20/%20audio');
    cy.get(".searchbar .search-container .MuiFormControl-root .MuiInputBase-root").type("Auriculares");
    cy.wait(2000);
    const botonSearch = cy.get(
      ".searchbar .search-container button"
    );
    botonSearch.click();
    cy.wait(2000);

    //Se agregan los filtros
    cy.get(".filter-item input[placeholder='Máx.']").type("40000");
    cy.wait(1500);
    cy.get('.filter-item svg').eq(0).click()
    cy.wait(2000);
    cy.get(".filter-item input[placeholder='Min.']").type("10000");
    cy.wait(1500);
    cy.get('.filter-item svg').eq(1).click()
    cy.wait(2000);

    cy.url().should('include','max_price=40000');
    cy.url().should('include','min_price=10000');

    const botonMasVendidos = cy.get(
      ".filter-item input[value='ventas_desc']"
    );
    botonMasVendidos.click();

    cy.url().should('include','orden=ventas_desc');

    //Se agrega el producto al carrito
    const botonVerDetalle = cy.get(
      ".product-grid .carousel-card:nth-child(1) .producto-card .producto-info .ver-detalles-container .ver-detalles a"
    )
    
    cy.wait(1500);
    botonVerDetalle.click();
    cy.wait(2000);

    const botonAumentarCantidad = cy.get(
      ".MuiButtonGroup-root button:nth-child(3)"
    );

    botonAumentarCantidad.click();
    botonAumentarCantidad.click();

    const botonAgregarAlCarrito = cy.get(
      ".agregar-carrito-btn"
    )
    cy.wait(1500);
    botonAgregarAlCarrito.click();
    cy.wait(1000);

    cy.get(".pop-up").should("be.visible");
    const botonCerrar = cy.get(
      ".agregar-container .btn-cerrar"
    );
    cy.wait(1500);
    botonCerrar.click();

    //Se abre el carrito
    const botonCarrito = cy.get(
      ".carrito a"
    );
    cy.wait(1500);
    botonCarrito.click();

    cy.get(
      ".cart-content .cart-item:nth-child(1) .cart-item-info h4"
    ).should('have.text', 'Auriculares Xiaomi Mi True Wireless');

    cy.get(
      ".cart-summary h3"
    ).should('contain.text', '74.700');


  })
})