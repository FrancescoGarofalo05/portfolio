# 👨‍💻 Francesco Garofalo - Portfolio Full Stack

**Portfolio personale per presentare competenze, progetti e contatti professionali.**

![Portfolio Preview](https://via.placeholder.com/800x400/0D1117/58A6FF?text=Francesco+Garofalo+Portfolio)

---

## 🚀 Caratteristiche Principali

- 🎨 **Design Moderno e Responsive** – Tema scuro professionale, ottimizzato per mobile, tablet e desktop.
- 🧠 **Sezione Competenze** – Tecnologie organizzate visivamente con icone e animazioni.
- 📁 **Progetti Dinamici** – Le card dei progetti vengono caricate da un file `projects.json` (facile da aggiornare).
- 📬 **Form Contatti Sicuro** – Modale con invio email tramite **Web3Forms**. La mia email **NON** è esposta nel codice.
- 🔒 **Privacy & Cookie** – Modale dedicata con informativa GDPR di base.
- ⚡ **Performance** – Typewriter effect, scroll animations (Intersection Observer) e lazy loading.
- 🔍 **SEO Friendly** – Meta tag ottimizzati e struttura semantica.

---

## 🛠️ Tecnologie Utilizzate

| Tecnologia            | Utilizzo                                                     |
| --------------------- | ------------------------------------------------------------ |
| **HTML5**             | Struttura semantica                                          |
| **CSS3**              | Styling responsive, Flexbox, Grid, Animazioni                |
| **JavaScript (ES6+)** | Logica interattiva, caricamento progetti, modali, typewriter |
| **Web3Forms**         | Invio email dal form contatti (senza backend)                |
| **Font Awesome**      | Icone vettoriali                                             |
| **Google Fonts**      | Font Inter e Playfair Display                                |

---

## 📁 Struttura del Progetto

portfolio/
├── index.html # Pagina principale
├── projects.json # Database dei progetti
├── css/
│ └── style.css # Tutti gli stili (mobile-first)
├── js/
│ └── script.js # Logica JavaScript completa
├── src/
│ └── img/
│ └── logo.png # Logo personale
├── LICENSE # Licenza MIT
├── .gitignore # Esclusioni Git
└── README.md # Documentazione

text

---

## 🔧 Come Testare in Locale

1. **Clona il repository:**
   ```bash
   git clone https://github.com/FrancescoGarofalo05/portfolio.git
   Apri il progetto:
   ```

Puoi semplicemente aprire index.html con Live Server (VS Code) o doppio click.

Modifica i progetti:

Apri projects.json e aggiungi/rimuovi/modifica gli oggetti nell'array.

Configura il Form Contatti (Web3Forms):

Registrati su web3forms.com per ottenere una access_key gratuita.

In index.html, cerca <input type="hidden" name="access_key" value="..."> e sostituisci con la tua chiave.

📱 Responsive Design
Il layout si adatta a tutti i dispositivi:

Breakpoint Dispositivo Comportamento
< 768px Mobile Menu hamburger, card 1 colonna
768px - 1023px Tablet Card 2 colonne
≥ 1024px Desktop Card 3 colonne, menu laterale
🔐 Privacy e Sicurezza
Email Nascosta: L'indirizzo email non è presente nell'HTML. Viene gestito lato server da Web3Forms.

Nessun Cookie: Il sito non utilizza cookie di tracciamento.

Nessun Dato Salvato: I messaggi del form vengono solo inoltrati via email. Non esiste database.

🚀 Deploy su Vercel
Carica il progetto su GitHub.

Vai su Vercel e importa il repository.

Lascia le impostazioni di default (Vercel rileva automaticamente un progetto statico).

Clicca Deploy.

Ottieni un URL pubblico come https://tuo-portfolio.vercel.app.

📝 Aggiornare i Progetti
Modifica il file projects.json. Ogni progetto deve seguire questa struttura:

json
{
"id": 1,
"name": "Nome Progetto",
"category": "Categoria",
"description": "Breve descrizione del progetto.",
"icon": "📁",
"technologies": ["HTML", "CSS", "JS"],
"github": "https://github.com/...",
"hasDemo": true,
"demo": "https://demo.vercel.app",
"demoNote": "Nota opzionale per progetti senza demo"
}
👨‍💻 Autore
Francesco Garofalo
Web Developer Full-Stack

📧 Email: francesco.garofalo.dev05@gmail.com

💼 LinkedIn: linkedin.com/in/francesco-garofalo05

🐙 GitHub: github.com/FrancescoGarofalo05

📄 Licenza
Questo progetto è rilasciato sotto licenza MIT. Vedi il file LICENSE per i dettagli.

Realizzato con 💻 e ☕ da Francesco Garofalo
