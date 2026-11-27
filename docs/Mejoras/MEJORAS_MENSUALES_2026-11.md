# Mejoras y arreglos — Noviembre 2026

Registro en lenguaje simple de cada arreglo o mejora del extractor de órdenes de compra en PDF
(pdf2txt-json), que manda los pedidos al webhook de La Francisca. Entradas nuevas arriba de todo.

---

## 27/11/2026 — El extractor ya no manda pedidos a una dirección fija si falta la configuración

> **Estado: pendiente de deploy** (rama `integracion/2026-11-27`, sin pasar a `main`).

**Origen: encontrado por nosotros de forma proactiva**, en la revisión de seguridad del backlog (PRU-017).

**Qué pasaba, en criollo:** si alguien corría el extractor sin configurar a dónde mandar los pedidos,
igual los mandaba a una dirección de La Francisca escrita en el código. Esa dirección además quedaba
a la vista en un repositorio público.

**Qué se arregló:**
- Sin la variable `WEBHOOK_URL` el servidor no arranca y avisa qué falta.
- El script de prueba (`test.js`) ya no trae la dirección de un PDF del almacenamiento de La Francisca: se le pasa por parámetro.
- `.env.example` documenta `WEBHOOK_URL`, `SUPABASE_ANON_KEY` y `MAKE_WEBHOOK_SECRET`.
- Probado: sin `WEBHOOK_URL` sale con error; con la variable arranca normal. `tsc --noEmit` sin errores.

**Alcance:** solo cambia cómo se configura. Quien ya tenga `WEBHOOK_URL` en su `.env.local` no nota nada.

**Pendiente:** decidir si el proyecto sigue vivo (PRU-015). Las direcciones viejas siguen en el historial
del repositorio público; si se mantiene, conviene pasarlo a privado.
