# Jest Demo

## Matchers útiles

- `toEqual` — Comprueba igualdad profunda entre valores, objetos y arrays (compara estructura y contenido).
- `toStrictEqual` — Igual que `toEqual` pero más estricto: además de estructura y contenido, verifica constructores/prototipos, no ignora propiedades con valor `undefined` y distingue instancias de clases y huecos en arrays.
- `toContain` — Verifica que un array contiene un elemento o que un string contiene una subcadena.
- `toThrow` — Comprueba que una función lanza una excepción; opcionalmente puedes comprobar el mensaje o el tipo de error.

## Hooks

- `beforeAll` — Se ejecuta una vez antes de todos los tests en un bloque (`describe`); ideal para inicializaciones costosas (conexiones, datos compartidos).
- `beforeEach` — Se ejecuta antes de cada test; sirve para preparar o restablecer el estado previo a cada caso.
- `afterEach` — Se ejecuta después de cada test; útil para limpiar mocks, restablecer el DOM o liberar recursos tras cada prueba.
- `afterAll` — Se ejecuta una vez después de todos los tests en un bloque; se usa para limpieza final como cerrar conexiones.

## Test parametrizados (Tablas)

```javascript
describe('impuesto', () => {
    test.each([
        {monto: 100, tasa: 0.1, esperado: 10},
        {monto: 200, tasa: 0.2, esperado: 40},
    ])('calcula %o', ({monto, tasa, esperado}) => {
        expect(calcularImpuesto(monto, tasa)).toBe(esperado);
    });
});
```
