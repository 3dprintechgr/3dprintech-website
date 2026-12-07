
const articles = [
    {
        id: "why-3d-printing",
        category: {
            el: "ΕΙΣΑΓΩΓΗ",
            en: "INTRODUCTION"
        },
        title: {
            el: "Γιατί να επιλέξω 3D εκτυπωμένα προϊόντα;",
            en: "Why choose 3D printed products?"
        },
        excerpt: {
            el: "Ανακάλυψε πώς η τρισδιάστατη εκτύπωση προσφέρει ευελιξία, εξατομίκευση και λύσεις που δύσκολα βρίσκεις στην αγορά.",
            en: "Discover how 3D printing offers flexibility, customization and solutions that can be difficult to find on the market."
        },
        time: "4 min"
    },
    {
        id: "3d-printing-materials",
        category: {
            el: "ΥΛΙΚΑ",
            en: "MATERIALS"
        },
        title: {
            el: "Υλικά 3D εκτύπωσης: PLA, PETG και TPU",
            en: "3D printing materials: PLA, PETG and TPU"
        },
        excerpt: {
            el: "Ποιες είναι οι διαφορές των πιο δημοφιλών υλικών και ποιο ταιριάζει καλύτερα σε κάθε εφαρμογή;",
            en: "What are the differences between popular materials, and which one is best for each application?"
        },
        time: "5 min"
    },
    {
        id: "product-strength",
        category: {
            el: "ΑΝΤΟΧΗ",
            en: "DURABILITY"
        },
        title: {
            el: "Πόσο ανθεκτικά είναι τα 3D printed προϊόντα;",
            en: "How strong are 3D printed products?"
        },
        excerpt: {
            el: "Τι καθορίζει την αντοχή ενός αντικειμένου; Ο ρόλος του υλικού, του σχεδιασμού και των ρυθμίσεων εκτύπωσης.",
            en: "What determines an object's strength? The role of material, design and printing settings."
        },
        time: "5 min"
    },
    {
        id: "replacement-parts",
        category: {
            el: "ΕΠΙΣΚΕΥΕΣ",
            en: "REPAIRS"
        },
        title: {
            el: "Μπορούμε να κατασκευάσουμε ένα ανταλλακτικό που δεν υπάρχει στην αγορά;",
            en: "Can we make a replacement part that is no longer available?"
        },
        excerpt: {
            el: "Πώς μπορούμε να αναδημιουργήσουμε ένα εξάρτημα από δείγμα, φωτογραφίες ή μετρήσεις.",
            en: "How to recreate a part using a sample, photographs or measurements."
        },
        time: "6 min"
    },
    {
        id: "idea-to-object",
        category: {
            el: "ΣΧΕΔΙΑΣΜΟΣ",
            en: "DESIGN"
        },
        title: {
            el: "Από μια ιδέα σε ένα πραγματικό αντικείμενο",
            en: "From an idea to a real object"
        },
        excerpt: {
            el: "Τα βασικά στάδια μιας κατασκευής: από την αρχική ιδέα και το 3D μοντέλο μέχρι το τελικό προϊόν.",
            en: "The main stages of a project: from the initial idea and 3D model to the finished product."
        },
        time: "4 min"
    },
    {
        id: "when-3d-printing-makes-sense",
        category: {
            el: "ΚΟΣΤΟΣ",
            en: "COST"
        },
        title: {
            el: "Πότε συμφέρει η 3D εκτύπωση;",
            en: "When does 3D printing make sense?"
        },
        excerpt: {
            el: "Πότε η 3D εκτύπωση αποτελεί οικονομική και πρακτική λύση σε σχέση με τις παραδοσιακές μεθόδους παραγωγής.",
            en: "When 3D printing is an economical and practical alternative to traditional manufacturing methods."
        },
        time: "5 min"
    },
    {
        id: "types-of-3d-printing",
        category: {
            el: "ΤΕΧΝΟΛΟΓΙΑ",
            en: "TECHNOLOGY"
        },
        title: {
            el: "Ποιοι είναι οι βασικοί τύποι 3D εκτύπωσης;",
            en: "What are the main types of 3D printing?"
        },
        excerpt: {
            el: "Μια απλή παρουσίαση των τεχνολογιών FDM, SLA, MSLA, DLP, SLS και MJF και των διαφορών τους.",
            en: "A simple overview of FDM, SLA, MSLA, DLP, SLS and MJF technologies and their differences."
        },
        time: "6 min"
    }
];

let currentLanguage = "el";

const articleList = document.getElementById("articleList");
const languageButton = document.getElementById("langToggle");

function renderArticles() {
    if (!articleList) return;

    articleList.innerHTML = articles.map((article, index) => `
            <a class="article-card" href="${
                article.id === 'why-3d-printing'? '/articles/01-why-3d-printing.html': 
                article.id === '3d-printing-materials'? '/articles/02-3d-printing-materials.html':
                article.id === 'product-strength' ? '/articles/03-strength-of-3d-printed-products.html':
                article.id === 'replacement-parts' ? '/articles/04-replacement-parts.html':
                article.id === 'idea-to-object' ? '/articles/05-idea-to-object.html':
                article.id === 'when-3d-printing-makes-sense' ? '/articles/06-when-3d-printing-makes-sense.html':
                article.id === 'types-of-3d-printing' ? '/articles/07-types-of-3d-printing.html':
                '/articles/article.html?id=' + article.id }">
                
            <div class="article-card-top">
                <span class="article-category">
                    ${article.category[currentLanguage]}
                </span>
                <span class="article-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>
            </div>

            <h2>${article.title[currentLanguage]}</h2>

            <p>${article.excerpt[currentLanguage]}</p>

            <div class="article-card-bottom">
                <span>${article.time}</span>
                <span class="article-read">
                    ${currentLanguage === "el" ? "Διάβασε το άρθρο" : "Read article"}
                    ↗
                </span>
            </div>
        </a>
    `).join("");
}

function setLanguage(language) {
    currentLanguage = language;

    document.documentElement.lang = language;

    if (languageButton) {
        languageButton.textContent = language === "el" ? "EN" : "EL";
        languageButton.setAttribute(
            "aria-label",
            language === "el" ? "Switch to English" : "Αλλαγή σε Ελληνικά"
        );
    }

    renderArticles();
}

if (languageButton) {
    languageButton.addEventListener("click", () => {
        setLanguage(currentLanguage === "el" ? "en" : "el");
    });
}

renderArticles();
