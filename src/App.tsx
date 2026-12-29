import './App.css'
import zehnJahre from '/10jahre.png';
import hands from '/assets/hands.svg';
import partyhat from '/assets/partyhat.svg';
import glass from '/assets/glass.svg';
import glasses from '/assets/glasses.svg';
import girlande from '/assets/girlande.svg';
import { useState, type FormEvent } from 'react';

const WHATSAPP_URL = 'https://chat.whatsapp.com/K12sCbswV6kDLrbcIb4skA?s=cl&p=i&ilr=0'; 
const WHATSAPP_URL_OK = 'https://chat.whatsapp.com/BvYR9LyuCAg311B40X5YEU?mode=gi_t';

function App() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState("");
  const [schoolClass, setSchoolClass] = useState("");
  const [mealPreference, setMealPreference] = useState("");
  const [intolerances, setIntolerances] = useState("");

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const submitRegistration = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus('loading');
    setSubmitMessage("");

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, surname, email, schoolClass, mealPreference, intolerances, consent }),
      });
      const result = await response.json() as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? 'Die Anmeldung konnte nicht gesendet werden.');
      }

      setSubmitStatus('success');
      setSubmitMessage('Die Zahlungsinformationen wurden dir per E-Mail zugestellt. Deine Anmeldung wird erst nach Zahlungseingang definitiv bestätigt.');
      setName("");
      setSurname("");
      setEmail("");
      setSchoolClass("");
      setMealPreference("");
      setIntolerances("");
      setConsent(false);
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(error instanceof Error ? error.message : 'Ein unerwarteter Fehler ist aufgetreten.');
    }
  };
  
  return (
    <main className="relative mx-auto max-w-4xl px-3 sm:px-6 pb-8 sm:pb-20 overflow-hidden">
        <img src={partyhat} className="pointer-events-none absolute -right-4 top-4 h-20 w-20 sm:right-4 sm:-top-2 sm:h-20 sm:w-20 md:h-28 md:w-28 -rotate-12" style={{ color: 'var(--text-h)' }} />
        <img src={glass} className="pointer-events-none absolute -left-12 bottom-4 h-24 w-24 sm:-left-8 sm:bottom-6 sm:h-24 sm:w-24 md:-left-16 md:h-32 md:w-32" style={{ color: 'var(--text-h)' }} />
        <img src={glasses} className="pointer-events-none absolute -right-4 bottom-8 h-24 w-24 sm:-right-8 sm:h-24 sm:w-24 md:h-32 md:w-32 md:block" style={{ color: 'var(--text-h)' }} />
        <img src={girlande} className="pointer-events-none absolute -left-6 -top-4 h-32 w-32 sm:-left-8 sm:h-40 sm:w-40 md:-left-8 md:h-48 md:w-48" style={{ color: 'var(--text-h)' }} />
      <div className="relative overflow-hidden text-primary">
        <header className="text-center relative z-10 flex flex-col items-center justify-center px-4 py-8">
          <img src={zehnJahre} alt="10 Jahre" className="h-24 w-auto sm:h-32 md:h-40" />
          <img src={hands} alt="Hands" className="pointer-events-none h-40 w-80 sm:h-28 sm:w-56 md:h-40 md:w-80" style={{ filter: 'invert(0.25) brightness(0.3)' }} />
          <p className="mt-8 text-xs sm:text-sm font-bold uppercase tracking-widest md:text-base">
            Klassentreffen der<br />Abschlussklassen 2017
          </p>
          <p className="mt-6 sm:mt-10 text-xs tracking-[0.3em] text-muted-foreground">
            2017 — 2027
          </p>
        </header>
      </div>
      {/* Event info */}
        <div className="mt-4 sm:mt-8 rounded-2xl border border-primary/20 bg-card/60 p-3 sm:p-8 backdrop-blur-sm">
          <h2 className="text-lg sm:text-2xl font-semibold">Wann & wo</h2>
          <dl className="mt-5 space-y-3 text-base">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Datum</dt>
              <dd>12. Juni 2027</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Ort</dt>
              <dd>
                Mensa, Kantonsschule Frauenfeld
                
              </dd>
            </div>
          </dl>
        </div>
        <div className="mt-6 sm:mt-10 rounded-2xl border-2 border-primary/30 bg-card/80 p-5 sm:p-8 shadow-lg backdrop-blur-sm">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Jetzt anmelden</p>
            <h2 className="mt-10 text-2xl sm:text-3xl font-semibold">Fürs Klassentreffen anmelden</h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground">
              Trage dich ein und erhalte die Zahlungsinformationen per E-Mail.
            </p>
          </div>
          <form onSubmit={submitRegistration} className="mx-auto mt-6 max-w-lg space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input className='border border-primary/30 bg-white/70 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30' type="text" name="name" placeholder="Vorname" required value={name} onChange={(e) => setName(e.target.value)} />
              <input className='border border-primary/30 bg-white/70 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30' type="text" name="surname" placeholder="Nachname" required value={surname} onChange={(e) => setSurname(e.target.value)} />
            </div>
            <input className='border border-primary/30 bg-white/70 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30' type="email" name="email" placeholder="E-Mail-Adresse" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className='border border-primary/30 bg-white/70 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30' type="text" name="schoolClass" placeholder="Klasse / Abschlussklasse (z. B. 3B)" required value={schoolClass} onChange={(e) => setSchoolClass(e.target.value)} />
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Essenspräferenz</legend>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex cursor-pointer items-center gap-2 rounded-md border border-primary/30 bg-white/70 p-3 text-sm">
                  <input type="radio" name="mealPreference" value="Fleisch" required checked={mealPreference === 'Fleisch'} onChange={(e) => setMealPreference(e.target.value)} />
                  Fleisch
                </label>
                <label className="flex cursor-pointer items-center gap-2 rounded-md border border-primary/30 bg-white/70 p-3 text-sm">
                  <input type="radio" name="mealPreference" value="Vegetarisch" required checked={mealPreference === 'Vegetarisch'} onChange={(e) => setMealPreference(e.target.value)} />
                  Vegetarisch
                </label>
              </div>
            </fieldset>
            <textarea className='border border-primary/30 bg-white/70 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30' name="intolerances" placeholder="Unverträglichkeiten / Allergien (optional)" rows={3} value={intolerances} onChange={(e) => setIntolerances(e.target.value)} />
            <div className="flex items-start">
              <input id="consent" type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border border-primary/30 text-primary focus:ring-2 focus:ring-primary/20" />
              <label htmlFor="consent" className="ml-2 block text-sm text-muted-foreground">
                Ich stimme zu, dass meine Angaben zur Anmeldung und Zahlungsabwicklung per E-Mail verwendet werden.
              </label>
            </div>
            <button
              type="submit"
              disabled={submitStatus === 'loading'}
              className="mt-2 cursor-pointer w-full rounded-full px-6 sm:px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              style={{ backgroundColor: 'var(--text-h)' }}
            >
              {submitStatus === 'loading' ? 'Wird gesendet...' : 'Jetzt anmelden'}
            </button>
            {submitStatus === 'success' && (
              <p className="text-center text-sm text-green-700">{submitMessage}</p>
            )}
            {submitStatus === 'error' && (
              <p className="text-center text-sm text-red-700">{submitMessage}</p>
            )}
            <p className="text-center text-xs text-muted-foreground">
              Deine Anmeldung wird erst nach Eingang der Zahlung von CHF 50.00 definitiv bestätigt.
            </p>
          </form>
        </div>

        {/* Event info - Accordion */}
        <div className="mt-4 sm:mt-16 rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-sm overflow-hidden">
          <h2 className="text-lg sm:text-2xl font-semibold p-3 sm:p-8 pb-3 sm:pb-4">Informationen rund ums Event</h2>
          
          {/* Accordion Item 1 */}
          <div className="border-t border-primary/20">
            <button
              onClick={() => toggleAccordion(0)}
              className="w-full flex justify-between items-center p-3 sm:p-8 hover:bg-primary/5 transition"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Anmeldung</dt>
              <span style={{ color: 'var(--text-h)' }} className="text-xl">
                {openAccordion === 0 ? '−' : '+'}
              </span>
            </button>
            {openAccordion === 0 && (
              <div className="px-3 sm:px-8 pb-3 sm:pb-8 text-sm sm:text-base">
                <p>Die Anmeldung erfolgt über diese Website. Die Bestätigung wird erst nach Zahlungseingang per E-Mail versendet.</p>
                <p>Die Anmeldefrist endet am 30. April 2027.</p>
              </div>
            )}
          </div>

          {/* Accordion Item 2 */}
          <div className="border-t border-primary/20 text-left">
            <button
              onClick={() => toggleAccordion(1)}
              className="w-full flex justify-between items-center p-3 sm:p-8 hover:bg-primary/5 transition"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Menü</dt>
              <span style={{ color: 'var(--text-h)' }} className="text-xl">
                {openAccordion === 1 ? '−' : '+'}
              </span>
            </button>
            {openAccordion === 1 && (
              <div className="px-4 sm:px-8 pb-4 sm:pb-8 text-base text-left">
                <p className="mb-2">Apéro Riche.</p>
                <p>Getränke werden ebenfalls bereitgestellt.</p>
              </div>
            )}
          </div>

          {/* Accordion Item 3 */}
          <div className="border-t border-primary/20">
            <button
              onClick={() => toggleAccordion(2)}
              className="w-full flex justify-between items-center p-4 sm:p-8 hover:bg-primary/5 transition"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Ablauf</dt>
              <span style={{ color: 'var(--text-h)' }} className="text-xl">
                {openAccordion === 2 ? '−' : '+'}
              </span>
            </button>
            {openAccordion === 2 && (
              <div className="px-4 sm:px-8 pb-4 sm:pb-8 text-base text-left">
                <p>Der genaue Ablauf wird noch bekannt gegeben. Bleib gespannt!</p>
              </div>
            )}
          </div>

          {/* Accordion Item 4 */}
          <div className="border-t border-primary/20">
            <button
              onClick={() => toggleAccordion(3)}
              className="w-full flex justify-between items-center p-4 sm:p-8 hover:bg-primary/5 transition"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Kosten</dt>
              <span style={{ color: 'var(--text-h)' }} className="text-xl">
                {openAccordion === 3 ? '−' : '+'}
              </span>
            </button>
            {openAccordion === 3 && (
              <div className="px-4 sm:px-8 pb-4 sm:pb-8 text-base text-left">
                <p>Die Teilnahme kostet <strong>CHF 50.00 pro Person</strong>.</p>
                <p>Die Bezahlung erfolgt per Twint nach deiner Anmeldung.</p>
                <p>Deine Anmeldung wird erst definitiv bestätigt, sobald wir die Zahlung erhalten haben.</p>
              </div>
            )}
          </div>

          {/* Accordion Item 5 */}
          <div className="border-t border-primary/20">
            <button
              onClick={() => toggleAccordion(4)}
              className="w-full flex justify-between items-center p-4 sm:p-8 hover:bg-primary/5 transition"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Mitwirken</dt>
              <span style={{ color: 'var(--text-h)' }} className="text-xl">
                {openAccordion === 4 ? '−' : '+'}
              </span>
            </button>
            {openAccordion === 4 && (
              <div className="px-4 sm:px-8 pb-4 sm:pb-8 text-base text-left">
                <p>Du möchtest bei der Planung und Organisation mithelfen? Super, wir freuen uns über jede Unterstützung!</p>
                <p>Hier kannst du unserer WhatsApp-Gruppe beitreten: <a href={WHATSAPP_URL_OK} target="_blank" rel="noreferrer" className="text-primary underline">WhatsApp-Gruppe</a></p>
              </div>
            )}
          </div>

        </div>

        {/* WhatsApp */}
        <div className="mt-10 text-center">
          <h2 className="text-2xl font-semibold">Bleib auf dem Laufenden</h2>
          <p className="mt-2 text-muted-foreground">
            Tritt unserer WhatsApp-Gruppe bei für Updates und Smalltalk vor dem Treffen.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium text-white transition hover:opacity-90"
            style={{ backgroundColor: 'var(--text-h)' }}
          >
            WhatsApp-Gruppe beitreten
          </a>
        </div>
    <footer className="mt-16 text-center text-xs text-muted-foreground">
      <p>© {new Date().getFullYear()} designed and created by <a className='underline' href="https://melaniemenge.ch" target="_blank" rel="noopener noreferrer">melaniemenge.ch</a></p>
    </footer>
    </main>
  )
}

export default App
