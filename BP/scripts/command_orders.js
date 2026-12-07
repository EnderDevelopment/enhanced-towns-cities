// High command tools: order patrols, blockades, alerts, border status.
// Executed through custom item use / chat command hooks in main.js.

export const ORDERS = [
  { id: "patrol", label: "Ordenar patrulla en mi zona", stars: 0, radius: 48 },
  { id: "reinforcements", label: "Solicitar refuerzos", stars: 2, radius: 64 },
  { id: "roadblock", label: "Bloqueo de carretera", stars: 3, radius: 80 },
  { id: "border_close", label: "Cerrar puestos fronterizos", stars: 4, radius: 0 },
  { id: "border_open", label: "Abrir puestos fronterizos", stars: 0, radius: 0 },
  { id: "martial_law", label: "Declarar ley marcial", stars: 5, radius: 0 },
  { id: "alert", label: "Estado de alerta nacional", stars: 5, radius: 0 },
  { id: "deploy_armor", label: "Desplegar blindados", stars: 5, radius: 96 },
  { id: "deploy_troops", label: "Desplegar tropas", stars: 4, radius: 96 }
];

export function orderById(id) {
  return ORDERS.find(o => o.id === id) || null;
}

// Orders that need high command (authorityLevel >= 3)
export function canIssue(authorityLevel, order) {
  if (["martial_law", "alert", "border_close", "border_open"].includes(order.id)) {
    return authorityLevel >= 3;
  }
  return authorityLevel >= 1;
}
