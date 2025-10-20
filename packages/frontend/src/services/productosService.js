import {productos} from "../mockdata/productos.js";

export const getProductsSlowly = () => new Promise((resolve) => {
  setTimeout(() => {
    resolve(productos)
  }, 5000)
})