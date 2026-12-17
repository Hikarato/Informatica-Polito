# Eserciziario di Informatica

App web (PWA, funziona anche offline dopo il primo avvio) per prepararsi all'esame di Informatica (14BHD) al Politecnico di Torino.

- **Mappa**: 16 argomenti sui vertici di un ipercubo a 4 dimensioni, per circa 1.900 esercizi con svolgimento passo per passo. I primi 6 sono di teoria: basi e conversioni, complemento a 2, somme e overflow, bit e memorie, CPU e software, concetti di Python e «che cosa stampa?». Gli altri 10 sono le famiglie di tracce F1–F10, ciascuna con il suo schema mentale. In fondo agli argomenti ci sono le 31 domande d'esame vere.
- **Tracce**: le 27 tracce d'esame raccolte, con testo originale, file di dati, ragionamento, soluzione e output atteso.
- **Laboratorio**: simulatore dell'ambiente d'esame (editor, cartella con i file della traccia, terminale). Il programma gira con Python 3 vero nel browser (Pyodide) e il pulsante **Verifica** confronta l'output con quello della soluzione. Ogni traccia si può scaricare come zip da aprire in CrownLabs o sul PC.
- **Esame**: 23 simulazioni da 90 minuti, con teoria e programmi e correzione automatica alla consegna. Le prime due sono le simulazioni ufficiali del corso. In questa sezione c'è anche il collegamento a CrownLabs.

Si usa da qui: https://hikarato.github.io/Informatica-Polito/

La cartella `py/` contiene Pyodide 0.29.5 (CPython compilato in WebAssembly), che serve a eseguire i programmi.
