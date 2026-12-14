export const categorias = [
  { label: "Luminarias", icono: "lamp" },
  { label: "Portones eléctricos", icono: "gate" },
  { label: "Poda", icono: "tree" },
  { label: "Contenedores", icono: "trash" },
  { label: "Vecinos ruidosos", icono: "sound" },
];
export const estados = ["Recibido", "En proceso", "Resuelto"] as const;
export type Estado = (typeof estados)[number];
export type Entrada = { estado: Estado; fecha: number; nota: string };
export type Reporte = {
  id: string;
  uid: string;
  tipo: number;
  ubicacion: string;
  descripcion: string;
  estado: Estado;
  historial: Entrada[];
  creadoEn: number;
  confirmado?: boolean;
};
export const folio = (id: string) => "RC-" + id.slice(0, 6).toUpperCase();
export const fecha = (ms: number) =>
  new Date(ms).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
