/** Parámetros de la URL, leídos en el cliente para que la página siga siendo estática. */
export const leerQuery = () => new URLSearchParams(window.location.search);
