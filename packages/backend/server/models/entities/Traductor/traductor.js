import es from './mensajes/es.json' with { type: "json" };
import en from './mensajes/en.json' with { type: "json" }; 
const idiomas = { es, en };

export class Traductor {
  constructor(idiomas) {
    this.idiomas = idiomas;
  }


  traducir({ clave, idioma, valores = {} }) {
    let texto = this.idiomas[idioma]?.[clave];
    if (!texto) {
      return `Traducción no encontrada para clave "${clave}" en idioma "${idioma}"`;
    }
    texto = texto.replace(/\$\{(\w+)\}/g, (match, nombreVar) => {
      return valores.hasOwnProperty(nombreVar) ? valores[nombreVar] : match;
    });
    return texto;
  }
}