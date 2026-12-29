export const numero = (t: string) => Number(t.replace(/\D/g, '').slice(0, 9));
export const plata = (n: number) => (n ? n.toLocaleString('es-AR') : '');
export const hora = (d: Date | string) => new Date(d).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false });
