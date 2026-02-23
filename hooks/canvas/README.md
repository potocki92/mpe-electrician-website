# hooks/canvas

Dokumentacja obszaru hooków canvas 2D.

> Obecnie katalog pełni funkcję dokumentacyjną i referencyjną. Produkcyjne tło cząsteczek w tym projekcie jest realizowane przez `hooks/webgl`.

Jeśli w przyszłości wrócimy do canvas 2D, zalecane jest utrzymanie analogicznej architektury jak w `webgl`:

- osobny hook dla resize,
- osobny hook dla pętli animacji,
- osobny hook dla inputu (mysz/touch),
- osobny hook dla logiki cząsteczek.
