# 🏋️ Ghisa Workout

Web app per smartphone per registrare **peso** e **allenamenti** e usare i **timer**. Non ha un server proprio: i dati stanno nel browser e, se vuoi, vengono copiati su un file Excel e su Google Fogli.

Versione descritta: **v12** (il numero è accanto al titolo nell'app).

## Indice
- [Schermate](#schermate)
- [Primo utilizzo](#primo-utilizzo)
- [Salvataggio e backup](#salvataggio-e-backup)
- [Configurare Google Fogli](#configurare-google-fogli)
- [Pubblicazione e aggiornamenti](#pubblicazione-e-aggiornamenti)
- [Struttura del progetto](#struttura-del-progetto)
- [Problemi frequenti](#problemi-frequenti)

## Schermate

In basso ci sono **Peso**, **Calendario allenamenti** e **Timer**. In alto **Tema**, **Excel**, **Fogli**, **Esporta** e **Importa**.

### Peso
- Inserisci data, ora e peso, anche più volte al giorno. Ogni pesata si può modificare o eliminare, e l'elenco si filtra per data.
- La spunta **Appena sveglio** indica la pesata al risveglio. Le altre sono assegnate in base all'ora:

| Indicatore | Serie | Quando |
|---|---|---|
| ● | Appena sveglio | con la spunta, a qualsiasi ora |
| ▲ | Mattina | 05:00 – 11:59 |
| ■ | Pomeriggio | 12:00 – 17:59 |
| ◆ | Sera | 18:00 – 04:59 |

- Il grafico mostra le medie settimanali (da lunedì) su 8 settimane fino all'ultima pesata. Ogni linea si accende e spegne con il suo tasto; di default c'è solo *Appena sveglio*.
- Le settimane senza dati non valgono zero e non vengono stimate: la linea si interrompe.

### Calendario allenamenti
Ha tre parti: **Calendario**, **Schede** ed **Esercizi**.

**Calendario**
- Sabati in blu, domeniche in rosso, festività nazionali italiane evidenziate (Pasqua e Lunedì dell'Angelo calcolati).
- Scegli un giorno, poi una scheda e **Usa questa scheda**: una sola per giorno.
- I risultati si salvano mentre scrivi. Il pallino segna i giorni con almeno un valore.

**Schede**
- Ogni scheda ha nome e giorno (*Scheda 1 - Giorno A*) ed è fatta di **slot**, riordinabili con **↑ Su** e **↓ Giù**.
- Ogni esercizio può essere **Zavorrato** (altrimenti è Bodyweight) e avere delle note.
- Tra uno slot e il successivo si può impostare un recupero.

| Modalità | Nella scheda | Nel consuntivo |
|---|---|---|
| Set e rep | set, ripetizioni, recupero tra le serie | ripetizioni per ogni set (e kg per set) |
| A tempo | **un solo esercizio**, tempo di esecuzione | secondi fatti (e kg) |
| Superset | almeno 2 esercizi, ripetizioni, serie, recupero tra le serie | ripetizioni di ogni esercizio per serie (e kg) |
| AMRAP | minuti totali, ripetizioni per giro | round, note e parziali, un valore di kg per esercizio |
| EMOM | giri, ripetizioni per esercizio | secondi per ogni minuto (e kg) |

I kg si inseriscono solo per gli esercizi zavorrati.

Nell'**EMOM** ogni esercizio occupa un minuto e la sequenza si ripete per il numero di giri: 3 esercizi per 3 giri fanno 9 minuti. Il recupero è `60 − secondi impiegati`.

**Esercizi**: elenco alfabetico, con aggiunta, modifica del nome ed eliminazione. Un esercizio nuovo si può creare anche dentro una scheda.

### Timer
- **Recupero**: conto alla rovescia con durate rapide o personalizzate.
- **Tabata**: lavoro, recupero e round configurabili (di partenza 20 s, 10 s, 8).
- Suono e vibrazione dipendono dal telefono e possono non partire a schermo spento.

## Primo utilizzo
1. Tocca **Cancella gli esempi**: finché ci sono, la copia su Google Fogli non parte.
2. Crea gli esercizi e le schede.
3. Assegna una scheda a un giorno e inserisci i risultati.
4. Collega Google Fogli.

**Storico delle schede:** assegnando una scheda, il giorno ne salva una copia. Le modifiche successive non cambiano il passato; per aggiornare un giorno va rimossa e riassegnata, perdendo i risultati di quel giorno.

## Salvataggio e backup

| Metodo | Come funziona | Cosa sapere |
|---|---|---|
| Browser | automatico | si perde cancellando i dati del sito |
| Google Fogli | automatico quando sei online | richiede la configurazione qui sotto |
| File Excel | tasto **Excel**: crea un file o usane uno di Ghisa | serve Chrome per Android 132+; a volte va toccato **Riattiva** |
| JSON | **Esporta** / **Importa** | manuale; l'importazione sostituisce tutto |

Excel e Google Fogli sono copie in **una sola direzione**: i fogli dell'app vengono riscritti, quindi per grafici e calcoli aggiungi fogli tuoi (su Google Fogli) o lavora su una copia (Excel).

### Cosa c'è nel Google Fogli
- `Pesate`, `Allenamenti`, `Schede`: dati leggibili.
- `Backup`: ultima copia completa.
- `Storico`: una copia al giorno, fino a 60 righe. Non modificare questi ultimi due.

Per ripristinare tocca **Fogli → Ripristina**: senza data prende l'ultima copia, con una data quella di quel giorno. **Su un telefono nuovo**, collega il foglio e ripristina prima di inserire dati.

## Configurare Google Fogli
1. In [Google Cloud](https://console.cloud.google.com) scegli un progetto e abilita **Google Sheets API**.
2. In **Google Auth Platform → Client** crea (o riusa) un client **Applicazione web**, con origine JavaScript `https://TUO-UTENTE.github.io` (senza il percorso del repository).
3. In **Pubblico** pubblica l'app: in stato "Test" il rinnovo dell'accesso scade dopo 7 giorni.
4. Crea un foglio Google **vuoto**.
5. Nell'app tocca **Fogli**, inserisci ID cliente, link del foglio e, se vuoi, il segreto client, poi **Salva e accedi**.

**Segreto client:** è facoltativo. Senza, l'accesso dura circa un'ora e poi serve un tocco su **Ricollega**. Con il segreto si rinnova da solo, ma segreto e token di rinnovo restano salvati nel browser. Google mostra il segreto solo quando lo crei.

Non scrivere mai il segreto nei file caricati su GitHub. L'accesso concesso vale per tutti i tuoi Fogli, e le altre pagine pubblicate sullo stesso `TUO-UTENTE.github.io` condividono la memoria del browser: pubblica lì solo codice di cui ti fidi.

## Pubblicazione e aggiornamenti
1. Crea un repository (pubblico, con il piano gratuito).
2. **Add file → Upload files**: carica i file estratti (non lo zip) nella radice, poi **Commit changes**.
3. **Settings → Pages → Deploy from a branch**, `main`, `/ (root)`, **Save**.
4. L'app è su `https://TUO-UTENTE.github.io/NOME-REPOSITORY/`.

**Installazione:** Android/Chrome, menu ⋮ → *Installa app*; iPhone/Safari, *Condividi → Aggiungi alla schermata Home* (la scrittura del file Excel non è disponibile).

**Aggiornare:** sostituisci i file con lo stesso nome, attendi circa 10 minuti, poi chiudi e riapri l'app.

## Struttura del progetto

| File | Contenuto |
|---|---|
| `index.html` | tutta l'app (HTML, CSS, JavaScript) |
| `sw.js` | uso offline: prima la rete, poi la copia salvata |
| `manifest.webmanifest` | nome, colori e icone per l'installazione |
| `icon-180.png`, `icon-512.png` | icone |
| `home.html`, `privacy.html`, `termini.html` | pagine richieste da Google (Branding) |
| `README.md` | questa guida |

L'unico script esterno è quello di accesso Google (`accounts.google.com/gsi/client`); senza rete il resto funziona comunque.

Lo script in `index.html` è diviso in: dati e salvataggio, **Peso**, **Calendario**, **Schede**, **Esercizi**, **Timer**, **Excel**, **Google Fogli** e funzioni generali. `render()` ridisegna la schermata.

### Dati
| Dove | Cosa |
|---|---|
| `localStorage` `ghisa1` | `w` pesate, `ex` esercizi, `sc` schede, `log` allenamenti per data, più preferenze |
| `localStorage` `ghisa1-google` | configurazione e accesso Google (non incluso nei backup) |
| IndexedDB `ghisa-file` | riferimento al file Excel scelto |

## Problemi frequenti
- **Non vedo le modifiche:** controlla il numero di versione, che GitHub **Actions** sia in verde e che non ci siano file rinominati come `index (1).html`.
- **`origin_mismatch`:** l'origine nel client OAuth non coincide con l'indirizzo dell'app.
- **"Il foglio non è vuoto":** collega un foglio nuovo.
- **"Il foglio contiene già una copia":** usa **Ripristina** per caricarla, oppure **Copia adesso** per sovrascriverla.
- **Accesso Google non riuscito aprendo il file in locale:** serve la versione pubblicata.
