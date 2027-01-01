import { describe, expect, it } from 'vitest';
import { lireValeurPrometheus } from './prometheus-query.external-mapper.js';

describe('lireValeurPrometheus', () => {
  it('renvoie la première valeur numérique de la réponse', () => {
    const valeur = lireValeurPrometheus({
      status: 'success',
      data: { result: [{ value: [1798818633.1, '8.49'] }] },
    });

    expect(valeur).toBe(8.49);
  });

  it('renvoie null quand la requête ne renvoie aucune série', () => {
    expect(
      lireValeurPrometheus({ status: 'success', data: { result: [] } }),
    ).toBeNull();
  });

  it('lève une erreur quand Prometheus répond en échec', () => {
    expect(() => lireValeurPrometheus({ status: 'error' })).toThrow();
  });
});
