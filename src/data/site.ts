
export const site = {
  name: 'DataMates',
  url: 'https://datamates.it',
  payoff: 'connect, discuss, go further',
  // Invito al server Discord, senza scadenza e senza limite di utilizzi (creato il 15/12/2026).
  // Se viene revocato va sostituito qui. Lasciare vuoto ('') per nascondere il pulsante.
  discordUrl: 'https://discord.gg/jExn7KQj36',
  description:
    'Community italiana su analytics, tracking e dati. Live gratuite e approfondimenti per chi questo lavoro lo fa davvero, senza corsi da vendere.',
};

// Data e durata della prossima live: etichetta, fine evento e link al calendario
// si ricavano da qui, così non ci sono copie da tenere allineate a mano.
const liveDate = '2026-12-17T18:00:00+01:00';
const liveDurationMinutes = 60;

const liveStart = new Date(liveDate);
const liveEnd = new Date(liveStart.getTime() + liveDurationMinutes * 60_000);
const romeDay = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
}).format(liveStart);
const romeTimeFormat = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome',
  hour: '2-digit',
  minute: '2-digit',
});
const romeTime = romeTimeFormat.format(liveStart);
// Es. "Giovedì 17 dicembre" (senza anno), per l'hero.
const romeShortDay = new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(liveStart);
// Formato richiesto da Google Calendar: 20261111T120000Z (UTC, senza separatori).
const calendarStamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');

// Prossima live. Aggiornare qui data, titolo, programma e speaker per le puntate successive.
export const nextLive = {
  number: 1,
  episode: 'Puntata 1',
  // Titolo dell'hero, una riga per voce; l'ultima parte (titleAccent) è in verde con la sottolineatura.
  titleLines: ['Agentic workflow', '& Automazioni AI', 'nella'],
  titleAccent: 'Web Analytics',
  // Titolo in una riga, per calendario, dati strutturati e titolo della pagina.
  title: 'Agentic workflow & Automazioni AI nella Web Analytics',
  subtitle: 'Cosa si può far fare davvero a un agente AI nella web analytics, oggi',
  // Testo sotto il titolo: **testo** diventa grassetto.
  lead: 'Cosa puoi delegare a un agente AI e cosa conviene ancora controllare di persona? Ne parliamo con **Marco Giordano**, founder di Seotistics.',
  date: liveDate,
  endDate: liveEnd.toISOString(),
  // Es. "Giovedì 17 dicembre 2026, ore 18:00" (ora italiana).
  dateLabel: `${romeDay.charAt(0).toUpperCase()}${romeDay.slice(1)}, ore ${romeTime}`,
  // Es. "Giovedì 17 dicembre" e "18:00 – 19:00", per l'hero.
  dayLabel: `${romeShortDay.charAt(0).toUpperCase()}${romeShortDay.slice(1)}`,
  timeRange: `${romeTime} – ${romeTimeFormat.format(liveEnd)}`,
  // Link "Aggiungi a Google Calendar" della pagina di conferma (orari in UTC).
  calendarDates: `${calendarStamp(liveStart)}/${calendarStamp(liveEnd)}`,
  channels: 'In diretta su YouTube e LinkedIn',
  // Registrazione su YouTube. Finché è valorizzata il sito è in modalità "dopo la live":
  // niente modulo di iscrizione, al suo posto il link al video.
  // Per annunciare la puntata successiva: spostare questa puntata in pastEpisodes,
  // aggiornare i dati qui sopra e lasciare vuoto ('').
  recordingUrl: '',
  agendaIntro: 'Dalla prima istruzione al controllo dei risultati, seguiamo il lavoro di un agente AI nella web analytics.',
  agenda: [
    {
      title: 'Costruire un workflow con un agente AI',
      text: 'Come si passa da una domanda di analisi a una sequenza di azioni? Vediamo dove il flusso può interrompersi e come accorgersene.',
    },
    {
      title: 'Le automazioni che usiamo ogni giorno',
      text: 'Marco, Paolo ed Enrico raccontano quali attività hanno già affidato all’AI e quali passaggi richiedono ancora un controllo manuale.',
    },
    {
      title: 'Quando serve il giudizio di un analista',
      text: 'Un risultato plausibile può nascondere un errore nei dati di partenza. Parliamo dei controlli da fare prima di prendere una decisione.',
    },
    {
      title: 'Le vostre domande in diretta',
      text: 'Scrivi in chat su LinkedIn o YouTube. Nell’ultima parte della live rispondiamo alle domande e discutiamo i vostri casi.',
    },
  ],
  // Ritratti scontornati (PNG/WebP trasparenti) in public/img/speaker.
  // Ordine = posizione nell'hero: sinistra, centro, destra. L'ospite va al centro.
  speakers: [
    { name: 'Paolo Bietolini', role: 'Host', photo: '/img/speaker/paolo.webp', width: 690, height: 738 },
    { name: 'Marco Giordano', role: 'Ospite', photo: '/img/speaker/marco.webp', width: 810, height: 1067 },
    { name: 'Enrico Chiolo', role: 'Host', photo: '/img/speaker/enrico.webp', width: 690, height: 706 },
  ],
};

// Puntate già andate in onda, dalla più recente.
export const pastEpisodes = [
  {
    number: 0,
    date: '2026-11-11',
    dateLabel: '11 novembre 2026',
    title: 'Fare tracking con l’AI',
    text: 'Paolo Bietolini ed Enrico Chiolo mettono alla prova l’AI su un container di Google Tag Manager. Cosa trova durante un audit? Dove sbaglia?',
    url: 'https://www.youtube.com/watch?v=KXIWYCHsibQ',
    thumb: '/img/puntate/puntata-0.webp',
    thumbAlt: 'Paolo Bietolini ed Enrico Chiolo nella Puntata 0',
  },
];

export const founders = ['Paolo Bietolini', 'Enrico Chiolo', 'Felice Carotenuto', 'Mattia Minafò'];
