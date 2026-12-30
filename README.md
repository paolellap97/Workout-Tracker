# 🏋️ Ghisa Workout

Web app pensata per lo smartphone per registrare **peso corporeo** e **allenamenti** e usare i **timer**. Non ha server né account: i dati restano nel browser del dispositivo.

## Cosa fa

La barra in basso ha tre sezioni: **Peso**, **Calendario allenamenti** e **Timer**. In alto ci sono **Tema** (chiaro o scuro), **Esporta** e **Importa**.

### Peso
- Inserisci data, ora e peso. Puoi registrare più pesate nello stesso giorno, anche in date passate.
- Ogni pesata si può modificare o eliminare, e l'elenco si può filtrare per data.
- Spunta **Appena sveglio** per la pesata fatta al risveglio. Le altre entrano in una fascia in base all'ora:

| Fascia | Orario |
|---|---|
| Mattina | 05:00 – 11:59 |
| Pomeriggio | 12:00 – 17:59 |
| Sera | 18:00 – 04:59 |

- Con i tasti sopra il grafico mostri o nascondi ogni linea; di default c'è solo **Appena sveglio**. Ogni linea ha il suo indicatore: ● appena sveglio, ▲ mattina, ■ pomeriggio, ◆ sera.
- Grafico e tabella mostrano la media di ogni fascia per settimana (da lunedì), su 8 settimane fino all'ultima pesata.
- Se in una settimana manca una fascia, il valore viene saltato: niente zeri né valori stimati, e la linea si interrompe.

### Calendario allenamenti
È diviso in tre parti: **Calendario**, **Schede** ed **Esercizi**.

**Calendario**
- Sabati in blu, domeniche in rosso, festività italiane in rosso con casella colorata (Pasqua e Lunedì dell'Angelo calcolati ogni anno; escluse le feste patronali).
- Tocca un giorno, scegli una scheda e premi **Usa questa scheda**. Si può assegnare una scheda per giorno.
- I risultati si salvano mentre scrivi. Un pallino indica i giorni con almeno un valore inserito.

**Schede**
- Ogni scheda ha un nome e un giorno (es. *Scheda 1 - Giorno A*) ed è composta da **slot**, riordinabili con **↑ Su** e **↓ Giù**.
- Per ogni esercizio puoi spuntare **Zavorrato** (di default è Bodyweight) e scrivere delle note.
- Tra uno slot e l'altro puoi impostare un recupero in secondi.

| Modalità | Cosa imposti | Cosa registri |
|---|---|---|
| Set e rep | set, ripetizioni, recupero tra le serie | ripetizioni di ogni set, kg se zavorrato |
| A tempo (un solo esercizio) | tempo di esecuzione | secondi fatti, kg se zavorrato |
| Superset (almeno 2 esercizi) | serie, ripetizioni, recupero tra le serie | ripetizioni di ogni esercizio per serie, kg se zavorrato |
| AMRAP | minuti totali, ripetizioni del giro | round completati, note e parziali, un valore di kg per esercizio |
| EMOM | giri, ripetizioni per esercizio | secondi impiegati in ogni minuto, kg se zavorrato |

**Come funziona l'EMOM:** ogni esercizio occupa un minuto e la sequenza si ripete per il numero di giri. Con 3 esercizi e 3 giri sono 9 minuti. Il recupero è calcolato come `60 − secondi impiegati`.

**Esercizi**
- Elenco in ordine alfabetico: puoi aggiungere, rinominare ed eliminare esercizi.
- Un esercizio nuovo si può creare anche mentre componi una scheda.

### Timer
- **Recupero:** conto alla rovescia con durate rapide (0:30, 1:00, 1:30, 2:00, 3:00) o personalizzate, con avvio, pausa e azzera.
- **Tabata:** lavoro, recupero e numero di round configurabili (di partenza 20 s, 10 s, 8 round), con fase e round sempre visibili.
- Suono e vibrazione dipendono dal dispositivo; a schermo spento o app in secondo piano potrebbero non partire.

## Come usarla

1. La prima volta trovi dei dati di esempio: toccando **Cancella gli esempi** e confermando, parti da zero.
2. Crea gli esercizi e le schede.
3. Assegna una scheda a un giorno del calendario e inserisci i risultati.

### Cose da sapere
- Quando assegni una scheda, il giorno ne salva una **copia**: le modifiche successive non cambiano lo storico. Per aggiornare un giorno, rimuovi e riassegna la scheda (**i risultati di quel giorno vanno persi**).
- I dati sono legati a quel browser e a quel dispositivo. Cancellando i dati del sito si perdono: fai **Esporta** ogni tanto.
- **Importa** sostituisce tutti i dati presenti con quelli del file.

## Salvataggio su file Excel
Tocca **Excel** in alto, poi **Crea nuovo file** (la prima volta) oppure **Usa file esistente**. Da lì ogni modifica viene scritta nel file dopo circa un secondo.

- Serve Chrome per Android 132 o successivo; iPhone e Firefox non lo supportano.
- Dopo aver riaperto l'app può servire un tocco su **Riattiva** per ridare il permesso.
- Fogli: `Pesate`, `Allenamenti`, `Schede` e `Backup` (usato per ricaricare i dati: non modificarlo).
- L'app riscrive tutto il file: le modifiche fatte a mano in Excel vengono perse. Per analisi e grafici lavora su una copia.

## Backup automatico su Google Drive
Ogni modifica viene copiata, quando sei online, nella cartella **Ghisa Backup** del tuo Drive: l'ultima versione più una al giorno per 60 giorni.

Lo script tiene aggiornato anche il Google Sheet **Ghisa Workout** (fogli `Pesate`, `Allenamenti`, `Schede`) nella stessa cartella: se non c’è lo crea. Quei tre fogli vengono riscritti a ogni modifica; grafici e calcoli vanno in fogli aggiuntivi.

**Configurazione (una volta sola, meglio da computer)**
1. Su <https://script.google.com> crea un **Nuovo progetto** e incolla il contenuto di `backup-drive.gs`.
2. Sostituisci `CAMBIAMI` con una parola segreta lunga e salva.
3. **Esegui il deployment → Nuovo deployment → App web**. Esegui come: **Me**. Chi ha accesso: **Chiunque**.
4. Autorizza l'accesso a Drive (per un tuo script Google mostra l'avviso di app non verificata: **Avanzate → Vai al progetto**).
5. Copia l'indirizzo che finisce con `/exec`.
6. Nell'app tocca **Backup**, incolla indirizzo e parola segreta, poi **Salva collegamento**.

Chi conosce indirizzo e parola segreta può leggere e scrivere i backup: non caricarli su GitHub.

**Telefono nuovo:** configura il collegamento e tocca **Ripristina da Drive** prima di inserire dati. Per una versione più vecchia, scarica il file da Drive e usa **Importa**.

## Struttura

| File | Contenuto |
|---|---|
| `index.html` | tutta l'app: stile, interfaccia e logica (HTML, CSS, JavaScript senza librerie) |
| `sw.js` | service worker per l'uso offline: prova la rete, altrimenti usa la copia salvata |
| `manifest.webmanifest` | nome, colori e icone per l'installazione sul telefono |
| `icon-180.png`, `icon-512.png` | icone dell'app |
| `README.md` | questa guida |

### Dentro `index.html`
Lo script è diviso in blocchi: dati di esempio e salvataggio, **Peso**, **Calendario**, **Schede**, **Esercizi**, **Timer** e funzioni generali (tema, esporta, importa). La funzione `render()` ridisegna la schermata attiva.

### Dati
Sono salvati in `localStorage`, con chiave `ghisa1`, come un unico oggetto JSON:

| Campo | Contenuto |
|---|---|
| `w` | pesate: data, ora, kg |
| `ex` | esercizi: identificativo e nome |
| `sc` | schede: nome, giorno, slot ed esercizi |
| `log` | per ogni data, la copia della scheda e i risultati |
| `theme`, `demo` | tema scelto e presenza dei dati di esempio |

## Pubblicazione con GitHub Pages
1. Crea un repository (pubblico, con il piano gratuito).
2. **Add file → Upload files**: carica i file (non lo zip) nella radice, poi **Commit changes**.
3. **Settings → Pages → Deploy from a branch**, scegli `main` e `/ (root)`, poi **Save**.
4. Dopo qualche minuto l'app è su `https://TUO-UTENTE.github.io/NOME-REPOSITORY/`.

Per installarla: su iPhone, in Safari, **Condividi → Aggiungi alla schermata Home**; su Android, in Chrome, menu **⋮ → Installa app**. I tuoi dati non finiscono nel repository.
