/**
 * Traduit la réponse de l'API de requête Prometheus (`/api/v1/query`) en valeur numérique.
 * Ne renvoie jamais le format Prometheus au domaine.
 */
export interface PrometheusQueryResponse {
  status: string;
  data?: {
    resultType?: string;
    result?: Array<{ value?: [number, string] }>;
  };
}

/** Première valeur du résultat, ou `null` si la requête ne renvoie aucune série. */
export function lireValeurPrometheus(
  corps: PrometheusQueryResponse,
): number | null {
  if (corps.status !== 'success') {
    throw new Error(`Réponse Prometheus en échec : ${corps.status}`);
  }
  const valeur = corps.data?.result?.[0]?.value?.[1];
  if (valeur === undefined) {
    return null;
  }
  const nombre = Number(valeur);
  return Number.isFinite(nombre) ? nombre : null;
}
