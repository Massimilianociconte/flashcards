# NeuroFlash

Piattaforma statica per ripassare flashcard V/F di neurofisiologia.

## Contenuto

- 120 flashcard totali.
- 70 card del Primo parziale.
- 50 card del Secondo parziale.
- Ogni card include domanda, risposta e motivazione.
- Le correzioni e il progresso sono salvati nel browser con `localStorage`.

## Uso locale

Apri `index.html` direttamente nel browser, oppure avvia un server statico:

```bash
python3 -m http.server 8000
```

Poi visita `http://localhost:8000`.

## GitHub Pages

1. Carica questi file nella root del repository.
2. Vai su `Settings` -> `Pages`.
3. In `Build and deployment`, scegli `Deploy from a branch`.
4. Seleziona il branch principale e la cartella `/root`.
5. Salva: GitHub pubblichera il sito statico.
