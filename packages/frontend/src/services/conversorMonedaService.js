import axios from 'axios';

export async function obtenerCotizaciones() {
  try {
    const response = await axios.get('https://api.exchangerate-api.com/v4/latest/USD');
    const rates = response.data.rates;

    return {
      dolar: 1,
      pesoArgentino: rates.ARS,
      real: rates.BRL
    };
  } catch (error) {
    console.error('Error al obtener cotizaciones:', error);
    throw new Error('No se pudieron obtener las cotizaciones');
  }
}