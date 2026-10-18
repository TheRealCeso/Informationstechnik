/**
 * IT-Learning Hub - Interactive Learning Platform
 * Perfect Symmetry & Step-by-Step Module Player Architecture
 * 
 * Features:
 * - Two Flagship Modules with custom illustrated Banner Covers:
 *   1. "Mein Erstes AI Learning Modul" (assets/banner-ai.jpg) -> 6 Guided Steps
 *   2. "Betrug im Internet erkennen: Phishing-Mails" (assets/banner-phishing.jpg) -> 6 Guided Steps
 * - All interactive tools are embedded into their respective module steps:
 *   - Feature 2: KI-Prompt-Labor (CLEAR-Live-Analyzer & Output-Simulator) -> Module 1 Step 3
 *   - Feature 1: Phishing-Posteingang-Simulator (4 Real-world Emails) -> Module 2 Step 3
 * - Feature 3: Offizielles druckbares Zertifikat (PDF / A4 Print Support)
 * - Feature 5: Native Web Audio API Sound System with Mute/Unmute Toggle
 * - LocalStorage state persistence, XP gamification, and confetti celebrations
 */

// ==========================================================
// CURRICULUM DEFINITIONS: 2 FLAGSHIP MODULES (6 STEPS EACH)
// ==========================================================
const MODULES_DATA = [
  {
    id: "ki-basics",
    title: "Mein Erstes AI Learning Modul",
    subtitle: "Dein kompakter Einstieg in die Praxis 🚀",
    category: "ki",
    categoryLabel: "Künstliche Intelligenz",
    duration: "ca. 8 Min.",
    xp: 150,
    level: "Einsteiger",
    isRecommended: true,
    isFirst: true,
    coverImage: "assets/banner-ai.jpg",
    description: "Verstehe Large Language Models, teste deine Prompts im integrierten Live-CLEAR-Labor und nutze generative KI sicher ohne Datenlecks.",
    icon: "brain-circuit",
    color: "from-indigo-600 to-purple-600",
    badgeColor: "bg-amber-300 text-slate-900 border-slate-900",
    tags: ["ChatGPT", "Gemini", "Claude", "CLEAR-Prompts", "Sicherheit"],
    steps: [
      {
        type: "concept",
        title: "Was ist Künstliche Intelligenz (und was nicht)?",
        subtitle: "Schritt 1: Das Fundament moderner Sprachmodelle verstehen",
        content: `
          <div class="space-y-6">
            <div class="p-4 bg-indigo-50/80 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] flex items-start space-x-3">
              <div class="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5 border border-slate-900">
                <i data-lucide="lightbulb" class="w-4 h-4"></i>
              </div>
              <div class="text-sm text-slate-800 leading-relaxed">
                <strong class="text-indigo-950 font-black">Die Kernbotschaft:</strong> Große Sprachmodelle (Large Language Models wie GPT-4, Claude oder Gemini) „denken“ nicht wie Menschen. Sie sind hochentwickelte statistische Textgeneratoren, die auf Basis von Milliarden Texten das jeweils <em>wahrscheinlichste nächste Wort</em> vorhersagen.
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="p-5 bg-white rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]">
                <div class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-900 text-slate-700 flex items-center justify-center font-black text-lg mb-3">1</div>
                <h4 class="font-black text-slate-900 text-sm mb-1">Klassische Software</h4>
                <p class="text-xs text-slate-600 leading-relaxed">Feste Regeln: <code>WENN A, DANN B</code>. Programme führen exakt aus, was Programmierer vorgeben. Kein Raum für eigene Interpretationen.</p>
              </div>

              <div class="p-5 bg-white rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]">
                <div class="w-10 h-10 rounded-xl bg-indigo-100 border border-slate-900 text-indigo-700 flex items-center justify-center font-black text-lg mb-3">2</div>
                <h4 class="font-black text-slate-900 text-sm mb-1">Machine Learning</h4>
                <p class="text-xs text-slate-600 leading-relaxed">Systeme erkennen Muster aus großen Datenmengen (z. B. Spam-Filter oder Bilderkennung für Fotos).</p>
              </div>

              <div class="p-5 bg-amber-50 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#eab308]">
                <div class="w-10 h-10 rounded-xl bg-amber-300 border border-slate-900 text-slate-900 flex items-center justify-center font-black text-lg mb-3">3</div>
                <h4 class="font-black text-slate-900 text-sm mb-1">Generative KI (LLMs)</h4>
                <p class="text-xs text-slate-700 leading-relaxed">Erschafft völlig neue Texte, Code, Zusammenfassungen und Ideen basierend auf deiner Texteingabe („Prompt“).</p>
              </div>
            </div>

            <div class="rounded-2xl bg-amber-50 border-2 border-slate-900 p-4 text-xs text-amber-950 flex items-center space-x-3 shadow-[2px_2px_0px_0px_#1e293b]">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-amber-600 shrink-0"></i>
              <span><strong>Wichtig für die Praxis:</strong> Weil KI Wahrscheinlichkeiten berechnet, kann sie mit voller Überzeugung falsche Informationen erfinden (sogenannte <em>Halluzinationen</em>). Jedes Ergebnis muss von dir kritisch geprüft werden!</span>
            </div>
          </div>
        `
      },
      {
        type: "interactive-prompt",
        title: "Die Kunst des Promptings: Das CLEAR-Prinzip",
        subtitle: "Schritt 2: Wie du mit klaren Anweisungen 10x bessere Ergebnisse erzielst",
        content: `
          <div class="space-y-6">
            <p class="text-sm text-slate-700">
              Ein „Prompt“ ist der Befehl, den du der KI gibst. Je präziser deine Anweisung, desto wertvoller das Ergebnis. Erlerne das <strong>CLEAR-Prinzip</strong>:
            </p>

            <!-- CLEAR Principle Cards -->
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              <div class="p-3 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                <span class="text-lg font-black text-indigo-600 block">C</span>
                <span class="font-bold text-slate-900">Context</span>
                <p class="text-[10px] text-slate-600 mt-1">Zielgruppe & Hintergrund</p>
              </div>
              <div class="p-3 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                <span class="text-lg font-black text-indigo-600 block">L</span>
                <span class="font-bold text-slate-900">Limits</span>
                <p class="text-[10px] text-slate-600 mt-1">Länge & Formatvorgaben</p>
              </div>
              <div class="p-3 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                <span class="text-lg font-black text-indigo-600 block">E</span>
                <span class="font-bold text-slate-900">Examples</span>
                <p class="text-[10px] text-slate-600 mt-1">Gute Muster-Beispiele</p>
              </div>
              <div class="p-3 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                <span class="text-lg font-black text-indigo-600 block">A</span>
                <span class="font-bold text-slate-900">Action</span>
                <p class="text-[10px] text-slate-600 mt-1">Klares Aktionsverb</p>
              </div>
              <div class="p-3 bg-white rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                <span class="text-lg font-black text-indigo-600 block">R</span>
                <span class="font-bold text-slate-900">Role</span>
                <p class="text-[10px] text-slate-600 mt-1">Experten-Rolle zuweisen</p>
              </div>
            </div>

            <!-- Interactive Comparison: Weak vs Pro Prompt -->
            <div class="mt-4 p-5 bg-slate-900 rounded-2xl text-white space-y-4 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#eab308]">
              <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                <span class="text-xs font-black uppercase tracking-wider text-amber-300">Interaktiver Prompt-Vergleich</span>
                <div class="flex items-center space-x-2">
                  <button id="btn-show-bad" onclick="showPromptComparison('bad')" class="px-3 py-1 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:text-white transition">Schwacher Prompt</button>
                  <button id="btn-show-good" onclick="showPromptComparison('good')" class="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white transition">Profi CLEAR-Prompt</button>
                </div>
              </div>

              <div id="prompt-display-area" class="space-y-3 font-mono text-xs">
                <!-- Injected via helper -->
              </div>
            </div>
          </div>
        `
      },
      {
        type: "prompt-lab",
        title: "Interaktives KI-Prompt-Labor: Dein Live CLEAR-Prüfer",
        subtitle: "Schritt 3: Teste und optimiere Prompts mit Sofort-Feedback & KI-Vorschau",
        content: `
          <div class="space-y-6">
            <!-- Instructions and Preset Buttons -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-indigo-50/80 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
              <div>
                <h4 class="font-black text-slate-900 text-sm">Labor-Aufgabe: Erreiche mindestens 80% CLEAR-Qualität!</h4>
                <p class="text-xs text-slate-600 mt-0.5">Tippe deinen eigenen Prompt ein oder lade eine Vorlage, um die Live-Reaktion zu testen.</p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
                <button type="button" onclick="loadSamplePrompt('bad')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white text-rose-700 hover:bg-rose-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] transition">
                  ⚠️ Schwach (0%)
                </button>
                <button type="button" onclick="loadSamplePrompt('medium')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-white text-amber-700 hover:bg-amber-50 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] transition">
                  ⚡ Mittel (40%)
                </button>
                <button type="button" onclick="loadSamplePrompt('perfect')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] transition">
                  ✨ Perfekt (100%)
                </button>
              </div>
            </div>

            <!-- Prompt Input & CLEAR Score Gauge -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <!-- Left 2 Cols: Textarea -->
              <div class="lg:col-span-2 space-y-2">
                <div class="flex items-center justify-between text-xs font-bold text-slate-700">
                  <label for="prompt-input" class="flex items-center space-x-1.5">
                    <span>🧪 Dein Prompt-Eingabefeld:</span>
                  </label>
                  <span class="text-[11px] text-slate-500 font-mono">Live-Prüfung aktiv</span>
                </div>
                <textarea id="prompt-input" rows="5" oninput="runLivePromptAnalysis()" 
                  class="w-full p-3.5 text-xs sm:text-sm font-mono bg-white border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_#1e293b] focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none placeholder:text-slate-400"
                  placeholder="Schreibe hier deinen Prompt... (z.B. 'Agiere als IT-Experte. Erstelle eine kurze Anleitung für Mitarbeiter...')"></textarea>
              </div>

              <!-- Right Col: CLEAR Score Gauge Box -->
              <div class="bg-slate-900 text-white p-4 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#eab308] flex flex-col justify-between space-y-3">
                <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span class="text-[10px] font-black uppercase tracking-wider text-amber-300">CLEAR-Score</span>
                  <span id="prompt-score-value" class="text-2xl font-black text-amber-400">0%</span>
                </div>
                <p class="text-[11px] text-slate-300 leading-snug">
                  Je mehr Kriterien (Kontext, Limits, Beispiele, Aktion, Rolle) erfüllt sind, desto präziser und sicherer wird das Resultat.
                </p>
                <div class="text-[10px] font-mono text-emerald-400 flex items-center space-x-1">
                  <span>🎯 Ziel:</span>
                  <span class="text-white font-bold">CLEAR-Level ≥ 80%</span>
                </div>
              </div>
            </div>

            <!-- Dynamic CLEAR Criteria Pills -->
            <div class="space-y-1.5">
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">Erfüllte CLEAR-Bausteine:</span>
              <div id="clear-status-cards" class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <!-- Dynamically populated by runLivePromptAnalysis() -->
              </div>
            </div>

            <!-- Simulated AI Output Preview -->
            <div class="space-y-2">
              <div class="flex items-center justify-between text-xs font-bold text-slate-700">
                <span class="flex items-center space-x-1.5">
                  <i data-lucide="bot" class="w-4 h-4 text-indigo-600"></i>
                  <span>Simulierte KI-Antwort (Live-Generierung):</span>
                </span>
                <span id="ai-model-tag" class="text-[10px] font-mono font-bold bg-slate-900 text-amber-300 px-2 py-0.5 rounded border border-slate-900">
                  Bereit
                </span>
              </div>
              <div class="p-4 bg-slate-950 text-slate-100 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b] font-sans text-xs sm:text-sm leading-relaxed min-h-[90px]" id="simulated-ai-output">
                Tippe einen Prompt ein, um zu sehen, wie sich die Qualität der KI-Antwort verändert...
              </div>
            </div>
          </div>
        `
      },
      {
        type: "concept",
        title: "IT-Sicherheit, Datenschutz & Schatten-IT",
        subtitle: "Schritt 4: Die 3 goldenen Sicherheitsregeln im Umgang mit KI",
        content: `
          <div class="space-y-6">
            <div class="text-sm text-slate-700 leading-relaxed">
              Öffentliche KI-Dienste wie das kostenlose ChatGPT speichern Eingaben in der Standardeinstellung, um ihre Modelle weiter zu trainieren. Ein unbedachter Klick kann zur <strong>Verletzung der DSGVO oder von Firmengeheimnissen</strong> führen.
            </div>

            <div class="space-y-3">
              <div class="p-4 bg-rose-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shrink-0 border border-slate-900">
                  <i data-lucide="lock" class="w-4 h-4"></i>
                </div>
                <div>
                  <h4 class="text-sm font-black text-rose-950">1. Niemals sensible Firmen- oder Kundendaten eingeben</h4>
                  <p class="text-xs text-rose-900 mt-1 leading-relaxed">
                    Namen, Kundenverträge, Passwörter, Finanzzahlen oder interner Quellcode haben in öffentlichen KIs nichts verloren. Nutze Platzhalter wie <code>[Kunde_A]</code>.
                  </p>
                </div>
              </div>

              <div class="p-4 bg-amber-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-sm shrink-0 border border-slate-900">
                  <i data-lucide="search" class="w-4 h-4"></i>
                </div>
                <div>
                  <h4 class="text-sm font-black text-amber-950">2. Keine ungeprüften Fakten oder Code ungefiltert übernehmen</h4>
                  <p class="text-xs text-amber-900 mt-1 leading-relaxed">
                    KI kann falsche Gesetze zitieren oder unsichere Code-Bibliotheken vorschlagen. Die Letztverantwortung für das Arbeitsergebnis liegt immer bei <strong>dir als Mensch (Human-in-the-Loop)</strong>.
                  </p>
                </div>
              </div>

              <div class="p-4 bg-emerald-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0 border border-slate-900">
                  <i data-lucide="shield-check" class="w-4 h-4"></i>
                </div>
                <div>
                  <h4 class="text-sm font-black text-emerald-950">3. Nur freigegebene Enterprise-Tools nutzen</h4>
                  <p class="text-xs text-emerald-900 mt-1 leading-relaxed">
                    Vermeide „Schatten-IT“ (private Konten für Unternehmensdaten). Verwende offizielle Unternehmenslizenzen (z.B. Microsoft Copilot oder Enterprise-Instanzen).
                  </p>
                </div>
              </div>
            </div>
          </div>
        `
      },
      {
        type: "quiz",
        title: "Wissensquiz: KI-Kompetenz prüfen",
        subtitle: "Schritt 5: Beweise dein Wissen und sammle deine 150 Erfahrungspunkte!",
        questions: [
          {
            id: "q1",
            question: "Szenario: Ein Kollege möchte einen langen Kundenvertrag schnell von einem kostenlosen öffentlichen KI-Tool zusammenfassen lassen. Was ist die richtige Vorgehensweise?",
            options: [
              { text: "Er kann den Vertrag bedenkenlos einfügen, da der Browser-Verlauf verschlüsselt ist.", isCorrect: false },
              { text: "Stopp! Vertrauliche Kundendaten dürfen nicht in öffentliche KIs eingegeben werden, da sie zum KI-Training gespeichert werden können.", isCorrect: true },
              { text: "Er muss lediglich das Firmenlogo aus dem Dokument entfernen.", isCorrect: false }
            ],
            explanation: "Richtig reagiert! Öffentliche Consumer-KIs speichern Texteingaben typischerweise zum Nachtraining. Das Einfügen ungeschwärzter Kundendaten stellt einen schweren Datenschutzverstoß (DSGVO) dar."
          },
          {
            id: "q2",
            question: "Was bedeutet der Begriff „KI-Halluzination“ in der Praxis?",
            options: [
              { text: "Wenn die KI frei erfundene oder falsche Informationen überzeugend als reale Fakten präsentiert.", isCorrect: true },
              { text: "Ein Fehler im Computermonitor bei der Darstellung von KI-Bildern.", isCorrect: false },
              { text: "Wenn die KI durch zu viele Anfragen überhitzt und langsamer wird.", isCorrect: false }
            ],
            explanation: "Genau! Weil LLMs Texte nach statistischen Wortwahrscheinlichkeiten formulieren, besitzen sie kein echtes Weltverständnis. Sie können Fakten, Quellen oder Gesetze erfinden, die täuschend echt klingen."
          },
          {
            id: "q3",
            question: "Welcher dieser drei Prompts folgt am besten den Prinzipien des professionellen Prompt-Engineerings (CLEAR)?",
            options: [
              { text: "„Schreib mir eine Mail an die IT.“", isCorrect: false },
              { text: "„Agiere als IT-Supportler. Verfasse eine verständliche 3-Punkte-Anleitung für Mitarbeiter zum Einrichten von 2FA auf dem Smartphone. Halte es kurz und freundlich.“", isCorrect: true },
              { text: "„Erkläre mir die gesamte IT-Sicherheit der Welt in einem Satz.“", isCorrect: false }
            ],
            explanation: "Perfekt! Dieser Prompt definiert die Rolle („IT-Supportler“), das Format („3-Punkte-Anleitung“), die Zielgruppe („Mitarbeiter“) und den Tonfall („kurz und freundlich“)."
          }
        ]
      },
      {
        type: "completion",
        title: "Glückwunsch! Du hast das Modul gemeistert",
        subtitle: "Schritt 6: Zertifikat & Abzeichen freigeschaltet",
        content: `
          <div class="text-center space-y-6 py-4">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-amber-300 border-2 border-slate-900 text-slate-900 shadow-[4px_4px_0px_0px_#1e293b] animate-bounce">
              <i data-lucide="award" class="w-10 h-10"></i>
            </div>

            <div class="space-y-2">
              <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-xs rounded-full border border-slate-900">
                MODUL ERFOLGREICH ABGESCHLOSSEN
              </span>
              <h3 class="text-2xl font-black text-slate-900">Auszeichnung: KI & Prompt Pioneer 🎖️</h3>
              <p class="text-sm text-slate-600 max-w-lg mx-auto">
                Du hast gelernt, wie Large Language Models ticken, wie man präzise Prompts schreibt und wie man Sicherheitsrisiken sowie Halluzinationen im Berufsalltag vermeidet.
              </p>
            </div>

            <!-- Reward Summary Box -->
            <div class="max-w-md mx-auto bg-slate-900 text-white p-6 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_#eab308] space-y-4">
              <div class="text-xs uppercase tracking-wider text-slate-400 font-bold">Deine Belohnung</div>
              <div class="flex items-center justify-around">
                <div class="text-center">
                  <div class="text-3xl font-black text-amber-400">+150</div>
                  <div class="text-xs text-slate-400 mt-1">XP erhalten</div>
                </div>
                <div class="h-8 w-px bg-slate-700"></div>
                <div class="text-center">
                  <div class="text-3xl font-black text-emerald-400">100%</div>
                  <div class="text-xs text-slate-400 mt-1">Quiz bestanden</div>
                </div>
                <div class="h-8 w-px bg-slate-700"></div>
                <div class="text-center">
                  <div class="text-3xl font-black text-indigo-400">Lvl 2</div>
                  <div class="text-xs text-slate-400 mt-1">Neuer Rang</div>
                </div>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button onclick="openCertificate()" class="w-full sm:w-auto px-6 py-3 bg-amber-300 hover:bg-amber-400 text-slate-900 font-black rounded-2xl shadow-[3px_3px_0px_0px_#1e293b] border-2 border-slate-900 transition flex items-center justify-center space-x-2">
                <i data-lucide="award" class="w-4 h-4"></i>
                <span>Zertifikat ansehen</span>
              </button>
              <button onclick="finishAndCloseModule()" class="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl shadow-[3px_3px_0px_0px_#1e293b] border-2 border-slate-900 transition flex items-center justify-center space-x-2">
                <i data-lucide="check" class="w-4 h-4 text-emerald-400"></i>
                <span>Zurück zur Übersicht</span>
              </button>
            </div>
          </div>
        `
      }
    ]
  },
  {
    id: "phishing",
    title: "Betrug im Internet erkennen: Phishing-Mails",
    subtitle: "Dein Guide gegen fiese Phishing-Fallen 🕵️‍♂️",
    category: "security",
    categoryLabel: "IT-Sicherheit",
    duration: "ca. 8 Min.",
    xp: 150,
    level: "Einsteiger",
    isRecommended: true,
    coverImage: "assets/banner-phishing.jpg",
    description: "Entlarve die 3 Säulen moderner Cyberangriffe: Gefälschte Phishing-Mails, manipulative Fake-URLs und betrügerische Fake-Login-Websites.",
    icon: "mail-warning",
    color: "from-rose-500 to-orange-500",
    badgeColor: "bg-rose-100 text-rose-700 border-rose-200",
    tags: ["Phishing-Mails", "Fake URLs", "Falsche Websites", "Domain-Check"],
    steps: [
      {
        type: "concept",
        title: "Das Phishing-Trio entlarven",
        subtitle: "Schritt 1: Die 3 Angriffsvektoren aus dem Banner verstehen",
        content: `
          <div class="space-y-6">
            <div class="p-4 bg-rose-50/90 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] flex items-start space-x-3">
              <div class="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 border border-slate-900">
                <i data-lucide="shield-alert" class="w-4 h-4"></i>
              </div>
              <div class="text-sm text-slate-800 leading-relaxed">
                <strong class="text-rose-950 font-black">Warum Phishing so gefährlich ist:</strong> Über 90% aller erfolgreichen Cyberangriffe starten mit einer manipulativen E-Mail. Kriminelle nutzen psychologische Trigger wie Dringlichkeit, Neugier oder Angst.
              </div>
            </div>

            <!-- The 3 Pillars from the Banner -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <!-- Pillar 1: Phishing-Mails -->
              <div class="p-5 bg-white rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]">
                <div class="w-10 h-10 rounded-xl bg-rose-100 border border-slate-900 text-rose-700 flex items-center justify-center text-lg mb-3">
                  ✉️⚡
                </div>
                <h4 class="font-black text-slate-900 text-sm mb-1">1. Phishing-Mails</h4>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Der Köder an der Angel: Täuschend echt gestaltete Nachrichten (z.B. angebliche Bank-Mahnung oder Paketbenachrichtigung), die dich zum überstürzten Handeln verleiten wollen.
                </p>
              </div>

              <!-- Pillar 2: Fake URL -->
              <div class="p-5 bg-white rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]">
                <div class="w-10 h-10 rounded-xl bg-amber-100 border border-slate-900 text-amber-700 flex items-center justify-center text-lg mb-3">
                  🌐🔍
                </div>
                <h4 class="font-black text-slate-900 text-sm mb-1">2. Fake URLs</h4>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Tricks in der Adresszeile: Tippfehler-Domains (Typosquatting) oder irreführende Subdomains wie <code>paypal.sicherheit-support.de</code> anstelle von <code>paypal.de</code>.
                </p>
              </div>

              <!-- Pillar 3: Falsche Websites -->
              <div class="p-5 bg-white rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]">
                <div class="w-10 h-10 rounded-xl bg-purple-100 border border-slate-900 text-purple-700 flex items-center justify-center text-lg mb-3">
                  ⚠️💻
                </div>
                <h4 class="font-black text-slate-900 text-sm mb-1">3. Falsche Websites</h4>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Die gefälschte Login-Maske: Sieht 1:1 aus wie Microsoft 365, Google oder deine Bank – stiehlt aber dein Passwort und sendet es direkt an die Angreifer!
                </p>
              </div>
            </div>

            <div class="p-4 bg-amber-50 rounded-2xl border-2 border-slate-900 text-xs text-amber-950 flex items-center space-x-3 shadow-[2px_2px_0px_0px_#1e293b]">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-amber-600 shrink-0"></i>
              <span><strong>Wichtig:</strong> Ein grünes Vorhängeschloss oder <code>https://</code> bedeutet lediglich, dass die Verbindung verschlüsselt ist – <em>nicht</em>, dass die Seite vertrauenswürdig oder echt ist!</span>
            </div>
          </div>
        `
      },
      {
        type: "interactive-url",
        title: "Interaktiver Link- & Domain-Inspektor",
        subtitle: "Schritt 2: Entlarve die Tricks in der Browser-Adresszeile",
        content: `
          <div class="space-y-6">
            <p class="text-sm text-slate-700">
              Klicke auf die verschiedenen Adressen, um zu sehen, wie ein IT-Sicherheitsexperte verdächtige Links analysiert:
            </p>

            <!-- Inspector Buttons -->
            <div class="flex flex-wrap gap-2">
              <button id="btn-url-subdomain" onclick="inspectUrl('subdomain')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                🚩 Beispiel 1: Subdomain-Trick
              </button>
              <button id="btn-url-typosquat" onclick="inspectUrl('typosquat')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                ⚠️ Beispiel 2: Buchstabendreher
              </button>
              <button id="btn-url-legit" onclick="inspectUrl('legit')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                ✅ Beispiel 3: Echte Adresse
              </button>
            </div>

            <!-- Dynamic Inspector Display Area -->
            <div id="url-inspect-display" class="space-y-3">
              <!-- Injected by inspectUrl() -->
            </div>
          </div>
        `
      },
      {
        type: "inbox-simulator",
        title: "Interaktiver Phishing-Posteingang (Praxis-Simulation)",
        subtitle: "Schritt 3: Untersuche 4 verdächtige E-Mails & triff deine Entscheidung",
        content: `
          <div class="space-y-4">
            <!-- Simulator Top Bar Info -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 bg-rose-50/80 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
              <div class="flex items-center space-x-2">
                <span class="text-xl">🕵️‍♂️</span>
                <div>
                  <h4 class="font-black text-slate-900 text-xs sm:text-sm">Deine Mission: Entlarve Cyber-Angriffe im Firmen-Postfach</h4>
                  <p class="text-[11px] text-slate-600">Prüfe Absender-Domain, Dringlichkeit und Links vor deiner Entscheidung.</p>
                </div>
              </div>
              <div class="flex items-center space-x-2 self-start sm:self-auto shrink-0">
                <span id="inbox-score-badge" class="px-2.5 py-1 rounded-xl bg-slate-900 text-amber-300 text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
                  0/4 Richtig gelöst
                </span>
              </div>
            </div>

            <!-- Two-Column Inbox Layout -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
              <!-- Left: Email List (5 cols) -->
              <div class="md:col-span-5 space-y-2">
                <div class="flex items-center justify-between text-xs font-bold text-slate-700 px-1">
                  <span>📬 Posteingang (4 Mails):</span>
                  <span id="simulator-status-pill" class="text-[10px] font-mono text-slate-500">0 von 4 bewertet</span>
                </div>
                <div id="inbox-list-container" class="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  <!-- Dynamically rendered by renderInboxList() -->
                </div>
              </div>

              <!-- Right: Email Viewer & Actions (7 cols) -->
              <div class="md:col-span-7 bg-white rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_#1e293b] p-4 sm:p-5 flex flex-col justify-between min-h-[380px]" id="mail-viewer-container">
                <!-- Dynamically rendered by renderMailViewer() -->
              </div>
            </div>
          </div>
        `
      },
      {
        type: "concept",
        title: "Der Notfall-Plan bei Phishing-Verdacht",
        subtitle: "Schritt 4: Richtig reagieren, wenn es brenzlig wird",
        content: `
          <div class="space-y-6">
            <div class="space-y-3">
              <div class="p-4 bg-emerald-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm shrink-0 border border-slate-900">1</div>
                <div>
                  <h4 class="text-sm font-black text-emerald-950">Innehalten & Nicht klicken</h4>
                  <p class="text-xs text-emerald-900 mt-1 leading-relaxed">
                    Egal wie dringend die Mail wirkt: Klicke auf keine Links und öffne niemals unaufgeforderte Anhänge (insb. .html, .zip oder .iso).
                  </p>
                </div>
              </div>

              <div class="p-4 bg-indigo-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-sm shrink-0 border border-slate-900">2</div>
                <div>
                  <h4 class="text-sm font-black text-indigo-950">Über einen zweiten Kanal verifizieren</h4>
                  <p class="text-xs text-indigo-900 mt-1 leading-relaxed">
                    Rufe den Kollegen oder die Bank über die bekannte Telefonnummer an (nicht die Nummer aus der verdächtigen E-Mail!).
                  </p>
                </div>
              </div>

              <div class="p-4 bg-rose-50 border-2 border-slate-900 rounded-2xl flex items-start space-x-3.5 shadow-[2px_2px_0px_0px_#1e293b]">
                <div class="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black text-sm shrink-0 border border-slate-900">3</div>
                <div>
                  <h4 class="text-sm font-black text-rose-950">Bereits Daten eingegeben? Sofort handeln!</h4>
                  <p class="text-xs text-rose-900 mt-1 leading-relaxed">
                    Keine Panik, aber schnell sein: Ändere sofort dein Passwort über die offizielle Seite und informiere umgehend das IT-Sicherheitsteam!
                  </p>
                </div>
              </div>
            </div>
          </div>
        `
      },
      {
        type: "quiz",
        title: "Phishing-Sicherheitscheck: Prüfe dein Gespür",
        subtitle: "Schritt 5: 3 knifflige Praxis-Szenarien lösen",
        questions: [
          {
            id: "phish_q1",
            question: "Du landest auf einer Webseite mit einem Schlosssymbol in der Adresszeile und 'https://'. Ist diese Seite garantiert sicher und echt?",
            options: [
              { text: "Ja, HTTPS garantiert, dass die Seite vom rechtmäßigen Betreiber stammt.", isCorrect: false },
              { text: "Nein! HTTPS bedeutet nur, dass die Verbindung verschlüsselt ist. Auch Betrüger können kostenlose SSL-Zertifikate für Fake-Seiten erstellen.", isCorrect: true },
              { text: "Nur wenn das Schloss zusätzlich grün hinterlegt ist.", isCorrect: false }
            ],
            explanation: "Genau richtig! Ein weit verbreiteter Irrglaube. HTTPS schützt nur vor Lauschangriffen im WLAN, sagt aber nichts darüber aus, ob der Betreiber der Seite kriminell ist!"
          },
          {
            id: "phish_q2",
            question: "In einer dringenden E-Mail deines angeblichen IT-Supports befindet sich ein Anhang mit dem Namen 'Sicherheitsupdate_2026.pdf.exe'. Was ist zu tun?",
            options: [
              { text: "Die Datei öffnen, da PDF-Dateien sicher sind.", isCorrect: false },
              { text: "Vorsicht, doppelte Dateiendung! Die Datei ist in Wahrheit eine ausführbare .exe-Schadsoftware (Trojaner). Auf keinen Fall öffnen!", isCorrect: true },
              { text: "Die Datei im Browser betrachten.", isCorrect: false }
            ],
            explanation: "Hervorragend erkannt! Angreifer tarnen ausführbare Malware (.exe) gerne mit doppelten Endungen wie .pdf.exe, um Nutzer in die Falle zu locken."
          },
          {
            id: "phish_q3",
            question: "Welche dieser Domains gehört WIRKLICH zu Microsoft?",
            options: [
              { text: "https://microsoft.support-verifizierung.de", isCorrect: false },
              { text: "https://support.microsoft.com", isCorrect: true },
              { text: "https://login-microsoft-security.info", isCorrect: false }
            ],
            explanation: "Exzellent! Maßgeblich ist immer die Hauptdomain direkt vor der Länderkennung (.com). Bei 'support.microsoft.com' ist die Hauptdomain 'microsoft.com'."
          }
        ]
      },
      {
        type: "completion",
        title: "Phishing-Modul gemeistert!",
        subtitle: "Schritt 6: Zertifikat & Abzeichen freigeschaltet",
        content: `
          <div class="text-center space-y-6 py-4">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-amber-300 border-2 border-slate-900 text-slate-900 shadow-[4px_4px_0px_0px_#1e293b] animate-bounce">
              <span class="text-4xl">🕵️‍♂️</span>
            </div>

            <div class="space-y-2">
              <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full border border-slate-900">
                TRAINING ERFOLGREICH BEENDET
              </span>
              <h3 class="text-2xl font-black text-slate-900">Auszeichnung: Phishing-Detektiv 🕵️‍♂️</h3>
              <p class="text-sm text-slate-600 max-w-lg mx-auto">
                Du kannst ab sofort gefälschte Mails, manipulative Fake URLs und täuschende Login-Masken sicher identifizieren und weißt, wie du dich und dein Team schützt.
              </p>
            </div>

            <!-- Reward Summary Box -->
            <div class="max-w-md mx-auto bg-slate-900 text-white p-6 rounded-3xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_#eab308] space-y-4">
              <div class="text-xs uppercase tracking-wider text-slate-400 font-bold">Deine Belohnung</div>
              <div class="flex items-center justify-around">
                <div class="text-center">
                  <div class="text-3xl font-black text-amber-400">+150</div>
                  <div class="text-xs text-slate-400 mt-1">XP erhalten</div>
                </div>
                <div class="h-8 w-px bg-slate-700"></div>
                <div class="text-center">
                  <div class="text-3xl font-black text-emerald-400">100%</div>
                  <div class="text-xs text-slate-400 mt-1">Quiz gelöst</div>
                </div>
                <div class="h-8 w-px bg-slate-700"></div>
                <div class="text-center">
                  <div class="text-3xl font-black text-indigo-400">Profi</div>
                  <div class="text-xs text-slate-400 mt-1">Sicherheitslevel</div>
                </div>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button onclick="openCertificate()" class="w-full sm:w-auto px-6 py-3 bg-amber-300 hover:bg-amber-400 text-slate-900 font-black rounded-2xl shadow-[3px_3px_0px_0px_#1e293b] border-2 border-slate-900 transition flex items-center justify-center space-x-2">
                <i data-lucide="award" class="w-4 h-4"></i>
                <span>Zertifikat ansehen</span>
              </button>
              <button onclick="finishAndCloseModule()" class="w-full sm:w-auto px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl shadow-[3px_3px_0px_0px_#1e293b] border-2 border-slate-900 transition flex items-center justify-center space-x-2">
                <i data-lucide="check" class="w-4 h-4 text-emerald-400"></i>
                <span>Zurück zur Übersicht</span>
              </button>
            </div>
          </div>
        `
      }
    ]
  }
];

// ==========================================================
// USER STATE & LOCAL STORAGE PERSISTENCE
// ==========================================================
const STORAGE_KEY = "it_learning_hub_state_v1";

let userState = {
  xp: 350,
  streak: 3,
  completedModules: {},
  simulatorResults: {},
  soundEnabled: true
};

// Active Learning Modal Session State
let activeModule = null;
let currentStepIndex = 0;
let quizAnswers = {};

// ==========================================================
// FEATURE 5: WEB AUDIO API SOUND SYSTEM
// ==========================================================
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, type, duration, delay = 0, vol = 0.15) {
  if (!userState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    setTimeout(() => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    }, delay);
  } catch (e) {
    console.warn("Audio Context warning:", e);
  }
}

function soundClick() {
  playTone(600, 'sine', 0.04, 0, 0.08);
}

function soundSuccess() {
  playTone(523.25, 'triangle', 0.15, 0, 0.18); // C5
  playTone(659.25, 'triangle', 0.18, 90, 0.18); // E5
  playTone(783.99, 'triangle', 0.25, 180, 0.22); // G5
}

function soundError() {
  playTone(280, 'sawtooth', 0.12, 0, 0.14);
  playTone(200, 'sawtooth', 0.2, 100, 0.14);
}

function soundFanfare() {
  playTone(523.25, 'triangle', 0.15, 0, 0.2);
  playTone(659.25, 'triangle', 0.15, 120, 0.2);
  playTone(783.99, 'triangle', 0.18, 240, 0.22);
  playTone(1046.50, 'triangle', 0.45, 380, 0.25); // C6
}

function toggleSound() {
  userState.soundEnabled = !userState.soundEnabled;
  saveState();
  updateSoundUI();
  if (userState.soundEnabled) {
    soundSuccess();
  }
}

function updateSoundUI() {
  const icon = document.getElementById("sound-icon");
  const label = document.getElementById("sound-label");
  if (icon) icon.textContent = userState.soundEnabled ? "🔊" : "🔇";
  if (label) label.textContent = userState.soundEnabled ? "Ton An" : "Stumm";
}

// ==========================================================
// APPLICATION LIFECYCLE & STATE RESTORATION
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateHeaderAndHeroStats();
  updateSoundUI();
  initLucide();
});

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      userState = { ...userState, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn("Could not load from localStorage:", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

function resetAllProgress() {
  soundClick();
  if (confirm("Möchtest du deinen gesamten Lernfortschritt wirklich zurücksetzen?")) {
    userState.completedModules = {};
    userState.simulatorResults = {};
    userState.xp = 200;
    saveState();
    updateHeaderAndHeroStats();
    alert("Fortschritt zurückgesetzt. Du kannst die Module nun erneut durchspielen!");
  }
}

function initLucide() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

// Update Topbar and Hero Symmetrical Statistics
function updateHeaderAndHeroStats() {
  const xpEl = document.getElementById("nav-xp");
  const streakEl = document.getElementById("nav-streak");
  const overallPctEl = document.getElementById("overall-progress-pct");
  const overallBarEl = document.getElementById("overall-progress-bar");

  if (xpEl) xpEl.textContent = `${userState.xp} XP`;
  if (streakEl) streakEl.textContent = `${userState.streak} Tage Streak`;

  const total = MODULES_DATA.length;
  const completedCount = Object.values(userState.completedModules).filter(m => m && m.completed).length;
  const percentage = Math.round((completedCount / total) * 100);

  if (overallPctEl) overallPctEl.textContent = `${percentage}% erledigt (${completedCount} / ${total})`;
  if (overallBarEl) overallBarEl.style.width = `${percentage}%`;

  // Update card badges dynamically:
  const kiStatusEl = document.getElementById("card-status-ki");
  if (kiStatusEl) {
    if (userState.completedModules["ki-basics"]?.completed) {
      kiStatusEl.innerHTML = `
        <span class="inline-flex items-center space-x-1 px-3 py-1 rounded-xl bg-emerald-500 text-white text-[11px] font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
          <i data-lucide="check" class="w-3.5 h-3.5 stroke-[3]"></i>
          <span>100% GEMEISTERT</span>
        </span>
      `;
    } else {
      kiStatusEl.innerHTML = `
        <span class="px-3 py-1 rounded-xl bg-amber-400 text-slate-900 text-[11px] font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
          +150 XP
        </span>
      `;
    }
  }

  const phishingStatusEl = document.getElementById("card-status-phishing");
  if (phishingStatusEl) {
    if (userState.completedModules["phishing"]?.completed) {
      phishingStatusEl.innerHTML = `
        <span class="inline-flex items-center space-x-1 px-3 py-1 rounded-xl bg-emerald-500 text-white text-[11px] font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
          <i data-lucide="check" class="w-3.5 h-3.5 stroke-[3]"></i>
          <span>100% GEMEISTERT</span>
        </span>
      `;
    } else {
      phishingStatusEl.innerHTML = `
        <span class="px-3 py-1 rounded-xl bg-amber-400 text-slate-900 text-[11px] font-black border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]">
          +150 XP
        </span>
      `;
    }
  }

  initLucide();
}

// Global Keyboard Navigation
window.addEventListener("keydown", (e) => {
  if (activeModule) {
    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowRight") {
      const nextBtn = document.getElementById("modal-next-btn");
      if (nextBtn && !nextBtn.disabled) nextStep();
    } else if (e.key === "ArrowLeft") {
      const prevBtn = document.getElementById("modal-prev-btn");
      if (prevBtn && !prevBtn.disabled) prevStep();
    }
  } else if (document.getElementById("certificate-modal")?.classList.contains("open")) {
    if (e.key === "Escape") {
      closeCertificate();
    }
  }
});

// ==========================================================
// MODAL STEP-BY-STEP LEARNING WINDOW CONTROLLER
// ==========================================================

function openModule(moduleId) {
  soundClick();
  const mod = MODULES_DATA.find(m => m.id === moduleId);
  if (!mod) return;

  activeModule = mod;
  currentStepIndex = 0;
  quizAnswers = {};

  document.getElementById("modal-category").textContent = mod.categoryLabel;
  document.getElementById("modal-title").textContent = mod.title;
  document.getElementById("modal-xp-potential").textContent = `+${mod.xp} XP`;

  renderCurrentStep();

  const modal = document.getElementById("learning-modal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  soundClick();
  const modal = document.getElementById("learning-modal");
  modal.classList.remove("open");
  document.body.style.overflow = "";
  activeModule = null;
  initLucide();
}

function renderCurrentStep() {
  if (!activeModule) return;

  const totalSteps = activeModule.steps.length;
  const step = activeModule.steps[currentStepIndex];

  document.getElementById("modal-step-counter").textContent = `Schritt ${currentStepIndex + 1} von ${totalSteps}`;
  const pct = Math.round(((currentStepIndex + 1) / totalSteps) * 100);
  document.getElementById("modal-progress-bar").style.width = `${pct}%`;

  // Step Indicator Dots
  const dotsContainer = document.getElementById("step-dots-container");
  dotsContainer.innerHTML = Array.from({ length: totalSteps }).map((_, i) => {
    let classes = "step-dot";
    if (i === currentStepIndex) classes += " active";
    else if (i < currentStepIndex) classes += " completed";
    return `<span class="${classes}"></span>`;
  }).join('');

  // Prev & Next Buttons
  const prevBtn = document.getElementById("modal-prev-btn");
  const nextBtn = document.getElementById("modal-next-btn");
  const nextLabel = document.getElementById("modal-next-label");
  const nextIcon = document.getElementById("modal-next-icon");

  prevBtn.disabled = currentStepIndex === 0;

  if (currentStepIndex === totalSteps - 1) {
    nextLabel.textContent = "Fertigstellen";
    nextIcon.setAttribute("data-lucide", "check");
  } else {
    nextLabel.textContent = "Weiter";
    nextIcon.setAttribute("data-lucide", "arrow-right");
  }

  const body = document.getElementById("modal-body");

  let stepHeaderHtml = `
    <div class="border-b border-slate-100 pb-4">
      <span class="text-xs font-bold text-indigo-600 uppercase tracking-wider">${step.subtitle}</span>
      <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-1">${step.title}</h3>
    </div>
  `;

  if (step.type === "quiz") {
    body.innerHTML = stepHeaderHtml + renderQuizStep(step);
  } else {
    body.innerHTML = stepHeaderHtml + step.content;
  }

  // Interactive Component Initializers based on current step type
  if (step.type === "interactive-prompt") {
    showPromptComparison("good");
  } else if (step.type === "interactive-url") {
    inspectUrl("subdomain");
  } else if (step.type === "prompt-lab") {
    initPromptLab();
  } else if (step.type === "inbox-simulator") {
    initInboxSimulator();
  }

  initLucide();
}

function nextStep() {
  if (!activeModule) return;

  const totalSteps = activeModule.steps.length;
  const step = activeModule.steps[currentStepIndex];
  
  if (step.type === "quiz") {
    const unanswered = step.questions.some(q => quizAnswers[q.id] === undefined);
    if (unanswered) {
      soundError();
      alert("Bitte beantworte alle Fragen im Quiz, bevor du fortfährst!");
      return;
    }
  }

  soundClick();

  if (currentStepIndex < totalSteps - 1) {
    currentStepIndex++;
    renderCurrentStep();
    document.getElementById("modal-body").scrollTop = 0;
  } else {
    finishAndCloseModule();
  }
}

function prevStep() {
  if (currentStepIndex > 0) {
    soundClick();
    currentStepIndex--;
    renderCurrentStep();
    document.getElementById("modal-body").scrollTop = 0;
  }
}

function finishAndCloseModule() {
  if (!activeModule) return;

  const isFirstCompletion = !userState.completedModules[activeModule.id]?.completed;

  if (isFirstCompletion) {
    userState.completedModules[activeModule.id] = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    userState.xp += activeModule.xp;
    userState.streak += 1;
    saveState();

    soundFanfare();
    triggerConfetti();
  } else {
    soundSuccess();
  }

  closeModal();
  updateHeaderAndHeroStats();
}

// ==========================================================
// QUIZ ENGINE WITH INSTANT EXPLANATIONS & SOUND
// ==========================================================

function renderQuizStep(step) {
  return `
    <div class="space-y-8 mt-2">
      ${step.questions.map((q, qIdx) => `
        <div class="space-y-3 bg-slate-50/70 p-5 rounded-2xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b]" id="question-block-${q.id}">
          <div class="flex items-start space-x-2.5">
            <span class="w-6 h-6 rounded-full bg-slate-900 text-amber-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-slate-900">
              ${qIdx + 1}
            </span>
            <p class="font-black text-slate-900 text-sm sm:text-base leading-snug">
              ${q.question}
            </p>
          </div>

          <div class="grid grid-cols-1 gap-2.5 pt-2">
            ${q.options.map((opt, optIdx) => `
              <button 
                onclick="handleQuizOptionSelect('${q.id}', ${optIdx})"
                id="opt-${q.id}-${optIdx}" 
                class="quiz-option text-xs sm:text-sm">
                <span class="w-5 h-5 rounded-md border border-slate-900 flex items-center justify-center font-bold text-xs text-slate-700 shrink-0 mt-0.5 bg-slate-100">
                  ${String.fromCharCode(65 + optIdx)}
                </span>
                <span class="flex-grow font-bold leading-relaxed text-slate-800">${opt.text}</span>
              </button>
            `).join('')}
          </div>

          <div id="feedback-${q.id}" class="hidden p-4 rounded-xl text-xs sm:text-sm font-bold mt-3 border-2 transition-all">
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function handleQuizOptionSelect(questionId, selectedIdx) {
  const step = activeModule.steps[currentStepIndex];
  const question = step.questions.find(q => q.id === questionId);
  if (!question) return;

  if (quizAnswers[questionId] !== undefined) return;

  quizAnswers[questionId] = selectedIdx;
  const isCorrect = question.options[selectedIdx].isCorrect;

  if (isCorrect) {
    soundSuccess();
  } else {
    soundError();
  }

  question.options.forEach((opt, idx) => {
    const btn = document.getElementById(`opt-${questionId}-${idx}`);
    if (btn) {
      btn.classList.add("answered");

      if (idx === selectedIdx) {
        if (opt.isCorrect) {
          btn.classList.add("correct");
        } else {
          btn.classList.add("incorrect");
        }
      } else if (opt.isCorrect) {
        btn.classList.add("unselected-correct");
      }
    }
  });

  const feedbackBox = document.getElementById(`feedback-${questionId}`);
  if (feedbackBox) {
    feedbackBox.classList.remove("hidden");

    if (isCorrect) {
      feedbackBox.className = "p-4 rounded-xl text-xs sm:text-sm font-bold mt-3 border-2 bg-emerald-50 border-emerald-600 text-emerald-950 flex items-start space-x-2.5 shadow-[2px_2px_0px_0px_#059669]";
      feedbackBox.innerHTML = `
        <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 shrink-0"></i>
        <div>
          <p class="font-black text-emerald-950">Richtig gelöst! (+50 XP)</p>
          <p class="mt-0.5 text-emerald-800 leading-relaxed font-normal">${question.explanation}</p>
        </div>
      `;
    } else {
      feedbackBox.className = "p-4 rounded-xl text-xs sm:text-sm font-bold mt-3 border-2 bg-rose-50 border-rose-600 text-rose-950 flex items-start space-x-2.5 shadow-[2px_2px_0px_0px_#dc2626]";
      feedbackBox.innerHTML = `
        <i data-lucide="x-circle" class="w-5 h-5 text-rose-600 shrink-0"></i>
        <div>
          <p class="font-black text-rose-950">Nicht ganz optimal!</p>
          <p class="mt-0.5 text-rose-800 leading-relaxed font-normal">${question.explanation}</p>
        </div>
      `;
    }
  }

  initLucide();
}

// ==========================================================
// INTERACTIVE PROMPT COMPARISON (MODULE 1 STEP 2)
// ==========================================================

function showPromptComparison(type) {
  soundClick();
  const area = document.getElementById("prompt-display-area");
  const badBtn = document.getElementById("btn-show-bad");
  const goodBtn = document.getElementById("btn-show-good");

  if (!area) return;

  if (type === "bad") {
    if (badBtn) badBtn.className = "px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 text-white transition";
    if (goodBtn) goodBtn.className = "px-3 py-1 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:text-white transition";

    area.innerHTML = `
      <div class="p-3 bg-slate-950 rounded-xl border border-rose-500/30 text-rose-300">
        <span class="text-slate-500">// Schwacher Prompt (vage, ohne Kontext, unsicher):</span><br>
        <strong class="text-white">„Schreib mir eine E-Mail an das Team über Passwörter.“</strong>
      </div>
      <div class="text-xs text-slate-400 font-sans space-y-1">
        <p class="text-rose-400 font-bold">⚠️ Was hier passiert:</p>
        <p>Die KI erfindet irgendeine beliebige Tonalität, rät die Zielgruppe, formuliert viel zu lange Texte und empfiehlt möglicherweise veraltete Sicherheitsstandards.</p>
      </div>
    `;
  } else {
    if (goodBtn) goodBtn.className = "px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white transition";
    if (badBtn) badBtn.className = "px-3 py-1 rounded-lg text-xs font-bold bg-slate-800 text-slate-300 hover:text-white transition";

    area.innerHTML = `
      <div class="p-3 bg-slate-950 rounded-xl border border-emerald-500/30 text-emerald-300 space-y-1">
        <span class="text-slate-500">// Profi CLEAR-Prompt (präzise, strukturiert & sicher):</span><br>
        <span class="text-indigo-400">[Role]:</span> Agiere als IT-Sicherheitsbeauftragter.<br>
        <span class="text-indigo-400">[Context]:</span> Unser Unternehmen führt nächste Woche verpflichtend 2FA ein.<br>
        <span class="text-indigo-400">[Action]:</span> Schreibe eine motivierende E-Mail an alle Mitarbeiter.<br>
        <span class="text-indigo-400">[Limits]:</span> Maximal 150 Wörter, freundlicher Tonfall, 3 klare Bulletpoints.<br>
        <span class="text-indigo-400">[Safety]:</span> Verwende keine echten Passwörter oder Firmeninterna als Beispiele.
      </div>
      <div class="text-xs text-slate-400 font-sans space-y-1">
        <p class="text-emerald-400 font-bold">✨ Das Ergebnis:</p>
        <p>Auf den Punkt formuliert, exakt in der richtigen Länge und ohne jegliche Schatten-IT- oder Datenschutzrisiken.</p>
      </div>
    `;
  }
}

// ==========================================================
// INTERACTIVE DOMAIN INSPECTOR (MODULE 2 STEP 2)
// ==========================================================

function inspectUrl(type) {
  soundClick();
  const display = document.getElementById("url-inspect-display");
  const btnLegit = document.getElementById("btn-url-legit");
  const btnSubdomain = document.getElementById("btn-url-subdomain");
  const btnTyposquat = document.getElementById("btn-url-typosquat");

  if (!display) return;

  if (type === "legit") {
    if (btnLegit) btnLegit.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnSubdomain) btnSubdomain.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnTyposquat) btnTyposquat.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";

    display.innerHTML = `
      <div class="p-3.5 bg-slate-950 rounded-xl border-2 border-emerald-500/50 text-emerald-300 font-mono text-xs shadow-inner">
        <span class="text-slate-500">// Echte offizielle Adresse:</span><br>
        <span class="text-slate-400">https://www.</span><strong class="text-white text-sm bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-500">paypal.de</strong><span class="text-slate-400">/signin</span>
      </div>
      <div class="p-3.5 bg-emerald-50 rounded-xl border-2 border-slate-900 text-xs text-emerald-950 space-y-1 shadow-[2px_2px_0px_0px_#059669]">
        <p class="font-black text-emerald-950 text-sm">✅ Analyse: Echte Hauptdomain</p>
        <p class="leading-relaxed">Die Hauptdomain direkt vor der Länderkennung (.de) lautet <strong>paypal</strong>. Der Datenverkehr geht direkt an das echte Unternehmen. Die Eingabe von Daten ist hier sicher.</p>
      </div>
    `;
  } else if (type === "subdomain") {
    if (btnSubdomain) btnSubdomain.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnLegit) btnLegit.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnTyposquat) btnTyposquat.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";

    display.innerHTML = `
      <div class="p-3.5 bg-slate-950 rounded-xl border-2 border-rose-500/50 text-rose-300 font-mono text-xs shadow-inner">
        <span class="text-slate-500">// Fiese Subdomain-Falle (Fake URL aus dem Banner):</span><br>
        <span class="text-slate-400">https://</span><span class="text-amber-400 bg-slate-800 px-1 rounded">paypal</span><span class="text-slate-400">.</span><strong class="text-white text-sm bg-rose-950 px-1.5 py-0.5 rounded border border-rose-500">verifizierung-sicherheit24.de</strong><span class="text-slate-400">/login</span>
      </div>
      <div class="p-3.5 bg-rose-50 rounded-xl border-2 border-slate-900 text-xs text-rose-950 space-y-1 shadow-[2px_2px_0px_0px_#dc2626]">
        <p class="font-black text-rose-950 text-sm">🚩 Alarm: Getäuschte Domain!</p>
        <p class="leading-relaxed">Lass dich niemals vom Wort <code>paypal</code> am Anfang blenden! In der DNS-Hierarchie ist das lediglich eine beliebige Subdomain. Die eigentliche Hauptdomain ist <strong>verifizierung-sicherheit24.de</strong> – betrieben von Angreifern!</p>
      </div>
    `;
  } else {
    if (btnTyposquat) btnTyposquat.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-600 text-white transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnLegit) btnLegit.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";
    if (btnSubdomain) btnSubdomain.className = "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 transition border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b]";

    display.innerHTML = `
      <div class="p-3.5 bg-slate-950 rounded-xl border-2 border-amber-500/50 text-amber-300 font-mono text-xs shadow-inner">
        <span class="text-slate-500">// Buchstabendreher & Dubiose Endung (Typosquatting):</span><br>
        <span class="text-rose-400 font-bold">http://</span><strong class="text-white text-sm bg-amber-950 px-1.5 py-0.5 rounded border border-amber-500">dhl-paket-abhoIung.info</strong><span class="text-slate-400">/status</span>
      </div>
      <div class="p-3.5 bg-amber-50 rounded-xl border-2 border-slate-900 text-xs text-amber-950 space-y-1 shadow-[2px_2px_0px_0px_#d97706]">
        <p class="font-black text-amber-950 text-sm">⚠️ Dreifacher Phishing-Alarm:</p>
        <p class="leading-relaxed">1. <strong>Kein HTTPS:</strong> Unverschlüsseltes <code>http://</code>. 2. <strong>Buchstabendreher:</strong> Im Wort "abhoIung" wurde das kleine 'l' durch ein großes 'I' ersetzt. 3. <strong>Fremde TLD:</strong> .info gehört nicht zur echten DHL.</p>
      </div>
    `;
  }
}

// Confetti Celebration Trigger
function triggerConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1 }
      });
    }, 250);
  }
}

// ==========================================================
// FEATURE 1: INTERAKTIVER PHISHING-SIMULATOR (MODULE 2 STEP 3)
// ==========================================================

const SIMULATOR_EMAILS = [
  {
    id: "mail-1",
    sender: "service@dhl-express-sendung.info",
    senderName: "DHL Express Zustellservice",
    subject: "Sendung DE-84920 wartet auf Freigabe (Zollgebühr ausstehend)",
    date: "Heute, 08:42 Uhr",
    isPhishing: true,
    content: `
      <p>Sehr geehrter Kunde,</p>
      <p>Ihr Paket mit der Sendungsnummer <strong>DE-84920</strong> konnte heute leider nicht zugestellt werden, da eine Zollgebühr in Höhe von <strong>2,49 €</strong> aussteht.</p>
      <div class="my-4 p-4 bg-slate-50 border-2 border-slate-900 rounded-xl text-center">
        <span class="inline-block px-5 py-2.5 bg-amber-400 text-slate-900 font-black rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] cursor-not-allowed">
          👉 Paket jetzt freigeben & Gebühr zahlen
        </span>
        <p class="text-[11px] text-slate-600 font-mono mt-2 bg-slate-200 py-1 px-2 rounded inline-block">Ziel-Link: http://dhl-paket-abhoIung.info/pay</p>
      </div>
      <p class="text-xs text-slate-500">Wird die Gebühr nicht innerhalb von 24 Stunden beglichen, senden wir das Paket an den Absender zurück.</p>
    `,
    explanation: "🚩 Dies ist eine Phishing-Mail! Die Absender-Domain lautet 'dhl-express-sendung.info' (nicht dhl.de). Zudem erzeugt sie künstlichen Zeitdruck ('in 24 Stunden') und der Link nutzt das unverschlüsselte 'http://dhl-paket-abhoIung.info' mit großem 'I' statt 'l'."
  },
  {
    id: "mail-2",
    sender: "noreply@email.teams.microsoft.com",
    senderName: "Microsoft Teams Benachrichtigungen",
    subject: "Lisa M. hat dir eine Direktnachricht gesendet",
    date: "Gestern, 16:15 Uhr",
    isPhishing: false,
    content: `
      <p>Hallo Alex,</p>
      <p>deine Kollegin Lisa M. hat dir eine neue Nachricht im Projekt-Kanal gesendet:</p>
      <blockquote class="my-3 pl-3 border-l-4 border-indigo-500 text-slate-700 italic bg-indigo-50/50 py-2 rounded-r-lg">
        „Hast du kurz 5 Minuten Zeit für das Update zum IT-Sicherheitsbericht vor dem morgigen Team-Meeting?“
      </blockquote>
      <div class="my-4">
        <span class="inline-block px-5 py-2.5 bg-indigo-600 text-white font-bold rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_#1e293b] cursor-not-allowed">
          In Microsoft Teams antworten
        </span>
        <p class="text-[11px] text-slate-600 font-mono mt-2 bg-slate-100 py-1 px-2 rounded inline-block">Ziel-Link: https://teams.microsoft.com/l/message/...</p>
      </div>
    `,
    explanation: "✅ Diese Mail ist echt! Die Domain 'email.teams.microsoft.com' ist eine verifizierte Subdomain von 'microsoft.com'. Der Link führt auf die offizielle Teams-Plattform und es werden keine Zugangsdaten abgefragt."
  },
  {
    id: "mail-3",
    sender: "ceo.weber.firmengruppe@gmail.com",
    senderName: "Dr. Thomas Weber (Geschäftsführung)",
    subject: "Dringende vertrauliche Bitte vor dem Meeting",
    date: "Heute, 09:12 Uhr",
    isPhishing: true,
    content: `
      <p>Hallo Alex,</p>
      <p>ich sitze gerade in einer wichtigen Konferenz mit externen Partnern und kann nicht telefonieren. Ich benötige dringend für eine Kundenbelohnung <strong>4x 100€ Apple App Store Gutscheinkarten</strong>.</p>
      <p>Könntest du diese bitte kurzfristig besorgen, die Codes auf der Rückseite freirubbeln und mir die Fotos direkt per Antwort auf diese Mail senden? Ich erstatte dir die Auslage heute Nachmittag sofort zurück.</p>
      <p>Bitte behandle dies diskret und vertraulich.</p>
      <p class="text-xs text-slate-500 mt-3">— Von meinem iPad gesendet</p>
    `,
    explanation: "🚩 Typischer 'CEO Fraud' / Chef-Betrug! Der Angreifer nutzt eine private Gmail-Adresse ('@gmail.com') und gibt vor, der Geschäftsführer zu sein. Merke: Führungskräfte fordern niemals Mitarbeiter auf, privat Gutscheinkarten zu kaufen!"
  },
  {
    id: "mail-4",
    sender: "admin@company-security-portal.de",
    senderName: "IT-Systembetreuung",
    subject: "WICHTIG: Kritisches Sicherheitsupdate für alle Mitarbeiter",
    date: "Heute, 11:05 Uhr",
    isPhishing: true,
    content: `
      <p>Hallo Kollege,</p>
      <p>aufgrund einer aktuellen Schwachstelle im Firmennetzwerk müssen alle Mitarbeiter das beigefügte Sicherheitspatch installieren.</p>
      <div class="my-4 p-3 bg-slate-100 border-2 border-slate-900 rounded-xl flex items-center space-x-3">
        <span class="text-2xl">📎</span>
        <div>
          <p class="font-mono text-xs font-bold text-slate-800">Sicherheitsupdate_v2.pdf.exe (1.4 MB)</p>
          <span class="text-[10px] text-rose-600 font-bold bg-rose-100 px-1.5 py-0.5 rounded">Gefährliche ausführbare Datei</span>
        </div>
      </div>
      <p class="text-xs text-slate-600">Bitte die Datei herunterladen und per Doppelklick ausführen, um deinen Account aktiv zu halten.</p>
    `,
    explanation: "🚩 Hochgefährliche Malware-Mail! Der angebliche PDF-Anhang hat in Wahrheit die Endung '.pdf.exe' – ein ausführbares Schadprogramm. Echte IT-Abteilungen verteilen Updates zentral und niemals als manuelle .exe-Dateien per E-Mail!"
  }
];

let activeMailId = "mail-1";

function initInboxSimulator() {
  renderInboxList();
  renderMailViewer();
  updateSimulatorStats();
}

function renderInboxList() {
  const container = document.getElementById("inbox-list-container");
  if (!container) return;

  container.innerHTML = SIMULATOR_EMAILS.map(mail => {
    const result = userState.simulatorResults[mail.id];
    const isSelected = mail.id === activeMailId;

    let statusBadge = "";
    let itemClass = "inbox-item p-3.5 ";

    if (isSelected) itemClass += " active";

    if (result) {
      if (result.isCorrect) {
        itemClass += " resolved-correct";
        statusBadge = `<span class="text-[10px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">✓ Richtig</span>`;
      } else {
        itemClass += " resolved-wrong";
        statusBadge = `<span class="text-[10px] font-black text-rose-700 bg-rose-100 px-2 py-0.5 rounded border border-rose-300">✗ Falsch</span>`;
      }
    } else {
      statusBadge = `<span class="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded">Offen</span>`;
    }

    return `
      <div onclick="selectMail('${mail.id}')" class="${itemClass}">
        <div class="flex items-center justify-between text-[11px] text-slate-500 mb-1">
          <span class="font-bold text-slate-900 truncate max-w-[180px]">${mail.senderName}</span>
          <span>${mail.date}</span>
        </div>
        <p class="font-bold text-xs text-slate-800 line-clamp-1 leading-snug">${mail.subject}</p>
        <div class="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
          <span class="text-[10px] font-mono text-slate-400 truncate max-w-[160px]">${mail.sender}</span>
          ${statusBadge}
        </div>
      </div>
    `;
  }).join('');
}

function selectMail(id) {
  soundClick();
  activeMailId = id;
  renderInboxList();
  renderMailViewer();
}

function renderMailViewer() {
  const container = document.getElementById("mail-viewer-container");
  if (!container) return;

  const mail = SIMULATOR_EMAILS.find(m => m.id === activeMailId);
  if (!mail) return;

  const result = userState.simulatorResults[mail.id];

  container.innerHTML = `
    <div class="space-y-4">
      <!-- Email Header Details -->
      <div class="border-b-2 border-slate-200 pb-4 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-black text-base sm:text-lg text-slate-900 leading-snug">${mail.subject}</h3>
          <span class="text-xs font-mono text-slate-500 shrink-0">${mail.date}</span>
        </div>
        <div class="text-xs text-slate-600 space-y-0.5">
          <p><strong>Von:</strong> ${mail.senderName} &lt;<span class="font-mono text-indigo-700 bg-slate-100 px-1 py-0.5 rounded">${mail.sender}</span>&gt;</p>
          <p><strong>An:</strong> Alex A. &lt;alex@company.local&gt;</p>
        </div>
      </div>

      <!-- Email Body -->
      <div class="prose prose-sm text-slate-800 leading-relaxed font-sans py-2">
        ${mail.content}
      </div>

      <!-- Feedback Area if already answered -->
      ${result ? `
        <div class="p-4 rounded-2xl border-2 ${result.isCorrect ? 'bg-emerald-50 border-emerald-600 text-emerald-950 shadow-[2px_2px_0px_0px_#059669]' : 'bg-rose-50 border-rose-600 text-rose-950 shadow-[2px_2px_0px_0px_#dc2626]'} space-y-1">
          <div class="flex items-center space-x-2 font-black text-sm">
            <span>${result.isCorrect ? '✅ Ausgezeichnet erkannt!' : '❌ Leider getäuscht!'}</span>
            <span class="text-xs font-mono font-bold">${result.isCorrect ? '(+20 XP)' : '(0 XP)'}</span>
          </div>
          <p class="text-xs leading-relaxed font-normal">${mail.explanation}</p>
        </div>
      ` : ''}
    </div>

    <!-- Decision Action Buttons -->
    <div class="pt-4 border-t-2 border-slate-900">
      <div class="text-xs font-bold text-slate-700 mb-2">Deine Einschätzung zu dieser Nachricht:</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button onclick="evaluateMail('${mail.id}', 'phishing')" 
                class="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b] active:translate-x-0.5 active:translate-y-0.5 transition flex items-center justify-center space-x-2">
          <span>🚨 Phishing melden</span>
        </button>

        <button onclick="evaluateMail('${mail.id}', 'safe')" 
                class="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm border-2 border-slate-900 shadow-[3px_3px_0px_0px_#1e293b] active:translate-x-0.5 active:translate-y-0.5 transition flex items-center justify-center space-x-2">
          <span>✅ Als sicher einstufen</span>
        </button>
      </div>
    </div>
  `;

  initLucide();
}

function evaluateMail(id, userChoice) {
  const mail = SIMULATOR_EMAILS.find(m => m.id === id);
  if (!mail) return;

  const isPhishing = mail.isPhishing;
  const isCorrect = (userChoice === 'phishing' && isPhishing) || (userChoice === 'safe' && !isPhishing);

  if (isCorrect) {
    soundSuccess();
  } else {
    soundError();
  }

  userState.simulatorResults[id] = {
    choice: userChoice,
    isCorrect: isCorrect
  };

  if (isCorrect) {
    userState.xp += 20;
  }

  saveState();
  renderInboxList();
  renderMailViewer();
  updateSimulatorStats();
  updateHeaderAndHeroStats();

  const total = SIMULATOR_EMAILS.length;
  const answered = Object.keys(userState.simulatorResults).length;
  if (answered === total) {
    const correctCount = Object.values(userState.simulatorResults).filter(r => r.isCorrect).length;
    if (correctCount >= 3) {
      soundFanfare();
      triggerConfetti();
    }
  }
}

function updateSimulatorStats() {
  const total = SIMULATOR_EMAILS.length;
  const answered = Object.keys(userState.simulatorResults).length;
  const correct = Object.values(userState.simulatorResults).filter(r => r.isCorrect).length;

  const statusPill = document.getElementById("simulator-status-pill");
  const badge = document.getElementById("inbox-score-badge");

  if (statusPill) {
    statusPill.textContent = `${answered} von ${total} bewertet (${correct} Treffer)`;
  }
  if (badge) {
    badge.textContent = `${correct}/${total} Richtig gelöst`;
  }
}

// ==========================================================
// FEATURE 2: INTERAKTIVES KI-PROMPT-LABOR (MODULE 1 STEP 3)
// ==========================================================

const SAMPLE_PROMPTS = {
  bad: "Schreib mir eine Mail an das Team über Sicherheit.",
  medium: "Schreibe eine kurze E-Mail an alle Mitarbeiter über die Wichtigkeit von Passwörtern. Halte es freundlich.",
  perfect: "Agiere als IT-Sicherheitsbeauftragter. Erstelle eine motivierende E-Mail an alle Mitarbeiter zur Einführung von 2FA. Format: Maximal 150 Wörter, 3 klare Bulletpoints, freundlicher Tonfall. Beispiel: 'Schritt 1: Authenticator-App herunterladen'. Keine sensiblen internen Passwörter verwenden."
};

function initPromptLab() {
  runLivePromptAnalysis();
}

function loadSamplePrompt(type) {
  soundClick();
  const input = document.getElementById("prompt-input");
  if (input && SAMPLE_PROMPTS[type]) {
    input.value = SAMPLE_PROMPTS[type];
    runLivePromptAnalysis();
  }
}

function runLivePromptAnalysis() {
  const input = document.getElementById("prompt-input");
  const text = input ? input.value : "";
  const lower = text.toLowerCase();

  const hasContext = /(für|zielgruppe|hintergrund|unternehmen|firma|mitarbeiter|team|kunden|abteilung|kontext|situation)/i.test(lower);
  const hasLimits = /(maximal|wörter|zeilen|stichpunkte|bullet|kurz|tabelle|absätze|wörtern|zeichen|max|format)/i.test(lower);
  const hasExamples = /(beispiel|muster|wie z\.b|format:|etwa:|beispielsweise|vorlage)/i.test(lower);
  const hasAction = /(schreib|erstell|analysier|fass|erklär|generier|formulier|zeig|verfass|prüf|liste|vergleiche)/i.test(lower);
  const hasRole = /(agiere als|du bist|in der rolle|als erfahrener|experte|spezialist|berater|support)/i.test(lower);

  const criteria = [
    { key: "C", name: "Context", active: hasContext, desc: "Zielgruppe & Hintergrund" },
    { key: "L", name: "Limits", active: hasLimits, desc: "Länge & Formatvorgaben" },
    { key: "E", name: "Examples", active: hasExamples, desc: "Muster-Beispiele" },
    { key: "A", name: "Action", active: hasAction, desc: "Aktionsverb (z.B. Erstelle)" },
    { key: "R", name: "Role", active: hasRole, desc: "Expertenrolle (Agiere als)" }
  ];

  const activeCount = criteria.filter(c => c.active).length;
  const scorePct = text.trim().length === 0 ? 0 : activeCount * 20;

  const scoreEl = document.getElementById("prompt-score-value");
  if (scoreEl) {
    scoreEl.textContent = `${scorePct}%`;
    if (scorePct >= 80) scoreEl.className = "text-2xl font-black text-emerald-400";
    else if (scorePct >= 40) scoreEl.className = "text-2xl font-black text-amber-400";
    else scoreEl.className = "text-2xl font-black text-rose-400";
  }

  const cardsContainer = document.getElementById("clear-status-cards");
  if (cardsContainer) {
    cardsContainer.innerHTML = criteria.map(c => `
      <div class="clear-pill ${c.active ? 'active' : 'inactive'}">
        <span class="w-6 h-6 rounded-lg ${c.active ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'} flex items-center justify-center font-black text-xs shrink-0">
          ${c.key}
        </span>
        <div class="overflow-hidden">
          <p class="leading-tight truncate">${c.name} ${c.active ? '✓' : '✗'}</p>
          <span class="text-[9px] text-slate-500 block truncate font-normal">${c.desc}</span>
        </div>
      </div>
    `).join('');
  }

  const previewEl = document.getElementById("simulated-ai-output");
  const modelTag = document.getElementById("ai-model-tag");

  if (previewEl) {
    if (text.trim().length === 0) {
      previewEl.textContent = "Tippe einen Prompt ein, um zu sehen, wie sich die Qualität der KI-Antwort verändert...";
      if (modelTag) modelTag.textContent = "Bereit";
    } else if (scorePct < 40) {
      previewEl.innerHTML = `<span class="text-rose-300">⚠️ Vages KI-Ergebnis:</span> „Hallo zusammen. Sicherheit ist wichtig. Bitte denkt daran, gute Passwörter zu nutzen und vorsichtig zu sein. Viele Grüße.“ <br><span class="text-slate-500 text-[11px] mt-1 block">Tipp: Definiere eine Rolle und füge ein Format-Limit (z.B. 3 Stichpunkte) hinzu!</span>`;
      if (modelTag) modelTag.textContent = "Qualität: Niedrig";
    } else if (scorePct < 80) {
      previewEl.innerHTML = `<span class="text-amber-300">⚡ Brauchbares KI-Ergebnis:</span> „Liebes Team, Passwörter schützen unsere Firmendaten. Nutzt lange Passphrasen und gebt sie niemals weiter. Bei Fragen steht die IT bereit.“ <br><span class="text-slate-500 text-[11px] mt-1 block">Tipp: Gib noch ein konkretes Textbeispiel und eine Ziel-Wortanzahl an!</span>`;
      if (modelTag) modelTag.textContent = "Qualität: Mittel";
    } else {
      previewEl.innerHTML = `<span class="text-emerald-300 font-bold">✨ Perfektes Profi-Ergebnis (CLEAR-optimiert):</span><br>
        <strong>Betreff: Mehr Schutz in 2 Minuten: So richtest du 2FA ein!</strong><br>
        Liebe Kolleginnen und Kollegen,<br>
        ab nächster Woche schützen wir unsere Systeme mit der Zwei-Faktor-Authentifizierung (2FA). Das bedeutet doppelter Schutz vor Phishing mit minimalem Aufwand:<br>
        • <strong>1. App laden:</strong> Microsoft Authenticator im App Store oder Google Play.<br>
        • <strong>2. QR-Code scannen:</strong> In deinem Firmen-Profil scannen und verknüpfen.<br>
        • <strong>3. Sicher sein:</strong> Künftig reicht ein kurzer Bestätigungs-Tipp auf dem Handy.<br>
        Euer IT-Sicherheitsteam`;
      if (modelTag) modelTag.textContent = "Qualität: Hervorragend (CLEAR 100%)";
    }
  }
}

// ==========================================================
// FEATURE 3: ECHTES ZERTIFIKAT (MODAL & PRINT)
// ==========================================================

function openCertificate() {
  soundSuccess();
  const modal = document.getElementById("certificate-modal");
  if (!modal) return;

  const now = new Date();
  const dateStr = now.toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
  const dateEl = document.getElementById("cert-date");
  if (dateEl) dateEl.textContent = dateStr;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  initLucide();
}

function closeCertificate() {
  soundClick();
  const modal = document.getElementById("certificate-modal");
  if (modal) modal.classList.remove("open");
  document.body.style.overflow = "";
}

function printCertificate() {
  soundClick();
  window.print();
}

// Global window bindings for HTML event listeners
window.openModule = openModule;
window.closeModal = closeModal;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.handleQuizOptionSelect = handleQuizOptionSelect;
window.showPromptComparison = showPromptComparison;
window.inspectUrl = inspectUrl;
window.finishAndCloseModule = finishAndCloseModule;
window.resetAllProgress = resetAllProgress;
window.toggleSound = toggleSound;
window.openCertificate = openCertificate;
window.closeCertificate = closeCertificate;
window.printCertificate = printCertificate;
window.selectMail = selectMail;
window.evaluateMail = evaluateMail;
window.loadSamplePrompt = loadSamplePrompt;
window.runLivePromptAnalysis = runLivePromptAnalysis;
