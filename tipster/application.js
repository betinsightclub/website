import { initI18n } from '../i18n/runtime.js';
const form=document.querySelector('#application'), fields=document.querySelector('#fields'), language=document.querySelector('#language'), result=document.querySelector('#result'), historyField=document.querySelector('#history'), noHistory=document.querySelector('#noHistory'), sports=[...form.querySelectorAll('[name=sports]')];
let i18n, validated=false;

const categories=['community','professional'];
const local={
  "de": {
    "choose": "Wähle deine Zusammenarbeit",
    "community": "Community-Tippgeber",
    "communityHelp": "Teile kostenlose Beiträge, baue deine Statistik und Follower auf. Leser können dich freiwillig mit Units belohnen; Referral-Units nach den geltenden Regeln.",
    "professional": "Professioneller Tippgeber",
    "professionalHelp": "Veröffentliche nach Prüfung und Vertrag kostenpflichtige Tipps. Du erhältst 50 % des Nettotippumsatzes; ein eigenes kostenpflichtiges Abo ist nach Qualifikation möglich.",
    "other": "Sonstige Sportart(en)",
    "cooperation": "Gewünschtes Kooperationsmodell (optional)",
    "roi": "Dokumentierter ROI (optional)",
    "hero": "Zwei Wege: Community oder Professional. Keine Aufnahmegebühr.",
    "model": "Kostenlos starten. Als Professional kannst du nach Prüfung und Vertrag mit kostenpflichtigen Tipps 50 % des Nettotippumsatzes verdienen.",
    "category": "Kategorie",
    "chooseFirst": "Bitte wähle zuerst eine Kategorie.",
    "notice": "Freiwillige Belohnungen sind verfügbar. Keine garantierten Einnahmen.",
    "path": "Dein Bewerbungsweg",
    "eyebrow": "INTERNATIONALES TIPPGEBER-PROGRAMM",
    "benefitsTitle": "Deine Vorteile bei BetInsight",
    "shareLabel": "Erlösbeteiligung für Professionals",
    "benefitRevenue": "50 % Nettotippumsatz für qualifizierte Professionals",
    "subjectLabel": "E-Mail-Betreff",
    "contract": "Tippgebervertrag erforderlich"
  },
  "en": {
    "choose": "Choose your collaboration",
    "community": "Community tipster",
    "communityHelp": "Share free posts, build your track record and followers. Readers can voluntarily reward you with Units; referral Units follow applicable rules.",
    "professional": "Professional tipster",
    "professionalHelp": "Offer paid tips after review and contract. Receive 50% of net tip revenue; your own paid subscription is available after qualification.",
    "other": "Other sport(s)",
    "cooperation": "Preferred cooperation model (optional)",
    "roi": "Documented ROI (optional)",
    "hero": "Two paths: Community or Professional. No joining fee.",
    "model": "Start free. As a Professional, earn 50% of net tip revenue from paid tips after review and contract.",
    "category": "Category",
    "chooseFirst": "Please choose a category first.",
    "notice": "Voluntary rewards are available. No guaranteed earnings.",
    "path": "Your application path",
    "eyebrow": "INTERNATIONAL TIPSTER PROGRAM",
    "benefitsTitle": "Your benefits at BetInsight",
    "shareLabel": "Revenue share for Professionals",
    "benefitRevenue": "50% of net tip revenue for qualified Professionals",
    "subjectLabel": "Email subject",
    "contract": "Tipster contract required"
  },
  "es": {
    "choose": "Elige tu modalidad de colaboración",
    "community": "Pronosticador de la comunidad",
    "communityHelp": "Comparte publicaciones gratuitas, construye tu historial y gana seguidores. Los lectores pueden recompensarte voluntariamente con Units; Units de referidos según las reglas vigentes.",
    "professional": "Pronosticador profesional",
    "professionalHelp": "Ofrece pronósticos de pago tras revisión y contrato. Recibe el 50 % de los ingresos netos por pronósticos; suscripción de pago propia tras cumplir los requisitos.",
    "other": "Otro(s) deporte(s)",
    "cooperation": "Modelo de colaboración preferido (opcional)",
    "roi": "ROI documentado (opcional)",
    "hero": "Dos vías: Comunidad o Profesional. Sin cuota de entrada.",
    "model": "Empieza gratis. Como Profesional, recibe el 50 % de los ingresos netos por pronósticos de pago tras revisión y contrato.",
    "category": "Categoría",
    "chooseFirst": "Selecciona primero una categoría.",
    "notice": "Las recompensas voluntarias están disponibles. No se garantizan ingresos.",
    "path": "Tu modalidad de solicitud",
    "eyebrow": "PROGRAMA INTERNACIONAL DE PRONOSTICADORES",
    "benefitsTitle": "Tus ventajas en BetInsight",
    "shareLabel": "Participación en ingresos para Profesionales",
    "benefitRevenue": "50 % de los ingresos netos por pronósticos para Profesionales cualificados",
    "subjectLabel": "Asunto del correo",
    "contract": "Contrato de pronosticador obligatorio"
  },
  "pt": {
    "choose": "Escolha sua modalidade de colaboração",
    "community": "Analista da comunidade",
    "communityHelp": "Compartilhe publicações gratuitas, desenvolva seu histórico e ganhe seguidores. Leitores podem recompensar você voluntariamente com Units; Units de indicação conforme as regras vigentes.",
    "professional": "Analista profissional",
    "professionalHelp": "Ofereça palpites pagos após avaliação e contrato. Receba 50% da receita líquida dos palpites; assinatura paga própria após qualificação.",
    "other": "Outro(s) esporte(s)",
    "cooperation": "Modelo de colaboração desejado (opcional)",
    "roi": "ROI documentado (opcional)",
    "hero": "Dois caminhos: Comunidade ou Profissional. Sem taxa de adesão.",
    "model": "Comece gratuitamente. Como Profissional, receba 50% da receita líquida dos palpites pagos após avaliação e contrato.",
    "category": "Categoria",
    "chooseFirst": "Escolha uma categoria primeiro.",
    "notice": "Recompensas voluntárias disponíveis. Não há garantia de ganhos.",
    "path": "Sua modalidade de inscrição",
    "eyebrow": "PROGRAMA INTERNACIONAL DE ANALISTAS",
    "benefitsTitle": "Suas vantagens na BetInsight",
    "shareLabel": "Participação na receita para Profissionais",
    "benefitRevenue": "50% da receita líquida dos palpites para Profissionais qualificados",
    "subjectLabel": "Assunto do e-mail",
    "contract": "Contrato de analista obrigatório"
  },
  "it": {
    "choose": "Scegli la modalità di collaborazione",
    "community": "Tipster della community",
    "communityHelp": "Condividi post gratuiti, costruisci uno storico e ottieni follower. I lettori possono ricompensarti volontariamente con Units; Units referral secondo le regole vigenti.",
    "professional": "Tipster professionista",
    "professionalHelp": "Offri pronostici a pagamento dopo verifica e contratto. Ricevi il 50% dei ricavi netti dei pronostici; abbonamento a pagamento proprio dopo la qualificazione.",
    "other": "Altro/i sport",
    "cooperation": "Modello di collaborazione preferito (facoltativo)",
    "roi": "ROI documentato (facoltativo)",
    "hero": "Due percorsi: Community o Professionista. Nessuna quota di iscrizione.",
    "model": "Inizia gratuitamente. Come Professionista, ottieni il 50% dei ricavi netti dei pronostici a pagamento dopo verifica e contratto.",
    "category": "Categoria",
    "chooseFirst": "Prima seleziona una categoria.",
    "notice": "Ricompense volontarie disponibili. Nessun guadagno garantito.",
    "path": "Il tuo percorso di candidatura",
    "eyebrow": "PROGRAMMA INTERNAZIONALE PER TIPSTER",
    "benefitsTitle": "I tuoi vantaggi su BetInsight",
    "shareLabel": "Quota dei ricavi per Professionisti",
    "benefitRevenue": "50% dei ricavi netti dei pronostici per Professionisti qualificati",
    "subjectLabel": "Oggetto dell’e-mail",
    "contract": "Contratto per tipster obbligatorio"
  },
  "fr": {
    "choose": "Choisissez votre collaboration",
    "community": "Pronostiqueur communautaire",
    "communityHelp": "Partagez des publications gratuites, développez votre historique et vos abonnés. Les lecteurs peuvent vous récompenser volontairement avec des Units ; Units de parrainage selon les règles.",
    "professional": "Pronostiqueur professionnel",
    "professionalHelp": "Proposez des pronostics payants après examen et contrat. Recevez 50 % des recettes nettes des pronostics ; abonnement payant personnel après qualification.",
    "other": "Autre(s) sport(s)",
    "cooperation": "Modèle de collaboration souhaité (facultatif)",
    "roi": "ROI documenté (facultatif)",
    "hero": "Deux parcours : Communauté ou Professionnel. Sans frais d’adhésion.",
    "model": "Commencez gratuitement. En tant que Professionnel, recevez 50 % des recettes nettes des pronostics payants après examen et contrat.",
    "category": "Catégorie",
    "chooseFirst": "Choisissez d'abord une catégorie.",
    "notice": "Récompenses volontaires disponibles. Aucun revenu garanti.",
    "path": "Votre parcours de candidature",
    "eyebrow": "PROGRAMME INTERNATIONAL DE PRONOSTIQUEURS",
    "benefitsTitle": "Vos avantages chez BetInsight",
    "shareLabel": "Part des recettes pour les Professionnels",
    "benefitRevenue": "50 % des recettes nettes des pronostics pour les Professionnels qualifiés",
    "subjectLabel": "Objet du courriel",
    "contract": "Contrat de pronostiqueur obligatoire"
  },
  "nl": {
    "choose": "Kies je samenwerking",
    "community": "Community-tipgever",
    "communityHelp": "Deel gratis berichten, bouw je statistieken en volgers op. Lezers kunnen je vrijwillig belonen met Units; referral-Units volgens de geldende regels.",
    "professional": "Professionele tipgever",
    "professionalHelp": "Bied betaalde tips aan na beoordeling en contract. Ontvang 50% van de netto-omzet uit tips; een eigen betaald abonnement is mogelijk na kwalificatie.",
    "other": "Andere sport(en)",
    "cooperation": "Gewenst samenwerkingsmodel (optioneel)",
    "roi": "Gedocumenteerde ROI (optioneel)",
    "hero": "Twee routes: Community of Professional. Geen inschrijfkosten.",
    "model": "Begin gratis. Als Professional ontvang je na beoordeling en contract 50% van de netto-omzet uit betaalde tips.",
    "category": "Categorie",
    "chooseFirst": "Kies eerst een categorie.",
    "notice": "Vrijwillige beloningen zijn beschikbaar. Geen gegarandeerde inkomsten.",
    "path": "Je aanmeldroute",
    "eyebrow": "INTERNATIONAAL TIPGEVERSPROGRAMMA",
    "benefitsTitle": "Jouw voordelen bij BetInsight",
    "shareLabel": "Omzetaandeel voor Professionals",
    "benefitRevenue": "50% van de netto-omzet uit tips voor gekwalificeerde Professionals",
    "subjectLabel": "E-mailonderwerp",
    "contract": "Tipgeverscontract verplicht"
  },
  "zh-tw": {
    "choose": "選擇合作方式",
    "community": "社群預測分析師",
    "communityHelp": "免費分享貼文、累積績效及追蹤者。讀者可自願使用 Units 獎勵你；推薦 Units 依適用規則取得。",
    "professional": "專業預測分析師",
    "professionalHelp": "通過審核並簽約後提供付費分析，獲得分析淨收入的 50%；符合資格後可提供自己的付費訂閱。",
    "other": "其他運動項目",
    "cooperation": "期望合作模式（選填）",
    "roi": "有紀錄的投資報酬率（選填）",
    "hero": "兩種方式：社群或專業。免加入費。",
    "model": "免費開始。專業分析師通過審核並簽約後，可獲付費分析淨收入的 50%。",
    "category": "類別",
    "chooseFirst": "請先選擇類別。",
    "notice": "自願獎勵已開放。不保證收入。",
    "path": "您的申請方式",
    "eyebrow": "國際預測分析師計畫",
    "benefitsTitle": "你在 BetInsight 的優勢",
    "shareLabel": "專業分析師收入分成",
    "benefitRevenue": "合資格專業分析師可獲分析淨收入的 50%",
    "subjectLabel": "電子郵件主旨",
    "contract": "須簽署分析師合約"
  }
};
const comparison={
  "de": {
    "summary": "Kategorien vergleichen",
    "features": "Möglichkeiten",
    "communityShort": "Community",
    "professionalShort": "Professional",
    "profile": "Kostenlose Bewerbung, Profil & Gratis-Tipps",
    "referral": "Follower, Statistik & Referral-Verdienst",
    "earn": "Geld verdienen mit Units¹",
    "paid": "Kostenpflichtige Tipps",
    "subscription": "Eigenes kostenpflichtiges Abo",
    "individual": "Individuelle Kooperation",
    "qualified": "Nach Qualifikation",
    "share": "50 % vom Nettotippumsatz²",
    "unitNote": "Units sind digitale Nutzungsrechte in BetInsight. Leser können dich mit bestätigten Kauf- oder freigegebenen Referral-Units belohnen. Erhaltene Belohnungs-Units kannst du nach den Regeln der Wechselstube verkaufen oder für freigegebene Leistungen nutzen.",
    "terms": "² Vergütung nach Prüfung und Vertrag; keine garantierten Einnahmen.",
    "communityHelp": "Teile kostenlose Beiträge, baue deine Statistik und Follower auf. Leser können dich freiwillig mit Units belohnen; Referral-Units nach den geltenden Regeln.",
    "notice": "Wähle die Kategorie, die zu dir passt. Die Vergütung richtet sich nach Qualifikation, Vertrag und Nutzung."
  },
  "en": {
    "summary": "Compare categories",
    "features": "Features",
    "communityShort": "Community",
    "professionalShort": "Professional",
    "profile": "Free application, profile & free tips",
    "referral": "Followers, statistics & referral earnings",
    "earn": "Earn money with Units¹",
    "paid": "Paid tips",
    "subscription": "Own paid subscription",
    "individual": "Individual cooperation",
    "qualified": "After qualification",
    "share": "50% of net tip revenue²",
    "unitNote": "Units are digital usage rights within BetInsight. Readers can reward you with verified purchased or released referral Units. Received reward Units may be sold under exchange rules or spent on eligible services.",
    "terms": "² Compensation after review and contract; no guaranteed earnings.",
    "communityHelp": "Share free posts, build your track record and followers. Readers can voluntarily reward you with Units; referral Units follow applicable rules.",
    "notice": "Choose the category that suits you. Compensation depends on qualification, contract and usage."
  },
  "es": {
    "summary": "Comparar categorías",
    "features": "Funciones",
    "communityShort": "Comunidad",
    "professionalShort": "Profesional",
    "profile": "Solicitud, perfil y pronósticos gratuitos",
    "referral": "Seguidores, estadísticas e ingresos por referidos",
    "earn": "Ganar dinero con Units¹",
    "paid": "Pronósticos de pago",
    "subscription": "Suscripción de pago propia",
    "individual": "Colaboración individual",
    "qualified": "Tras cumplir requisitos",
    "share": "50 % de ingresos netos por pronósticos²",
    "unitNote": "Las Units son derechos digitales de uso dentro de BetInsight. Los lectores pueden recompensarte con Units compradas verificadas o de referidos liberadas. Las recompensas recibidas pueden venderse según las reglas del mercado o usarse en servicios habilitados.",
    "terms": "² Remuneración tras revisión y contrato; sin ingresos garantizados.",
    "communityHelp": "Comparte publicaciones gratuitas, construye tu historial y gana seguidores. Los lectores pueden recompensarte voluntariamente con Units; Units de referidos según las reglas vigentes.",
    "notice": "Elige la categoría que más te convenga. La remuneración depende de los requisitos, el contrato y el uso."
  },
  "pt": {
    "summary": "Comparar categorias",
    "features": "Recursos",
    "communityShort": "Comunidade",
    "professionalShort": "Profissional",
    "profile": "Inscrição, perfil e palpites gratuitos",
    "referral": "Seguidores, estatísticas e ganhos por indicação",
    "earn": "Ganhar dinheiro com Units¹",
    "paid": "Palpites pagos",
    "subscription": "Assinatura paga própria",
    "individual": "Colaboração individual",
    "qualified": "Após qualificação",
    "share": "50% da receita líquida dos palpites²",
    "unitNote": "Units são direitos digitais de uso na BetInsight. Leitores podem recompensar você com Units compradas verificadas ou de indicação liberadas. Recompensas recebidas podem ser vendidas segundo as regras do mercado ou usadas em serviços habilitados.",
    "terms": "² Remuneração após avaliação e contrato; sem ganhos garantidos.",
    "communityHelp": "Compartilhe publicações gratuitas, desenvolva seu histórico e ganhe seguidores. Leitores podem recompensar você voluntariamente com Units; Units de indicação conforme as regras vigentes.",
    "notice": "Escolha a categoria que mais combina com você. A remuneração depende da qualificação, do contrato e do uso."
  },
  "it": {
    "summary": "Confronta le categorie",
    "features": "Funzionalità",
    "communityShort": "Community",
    "professionalShort": "Professionista",
    "profile": "Candidatura, profilo e pronostici gratuiti",
    "referral": "Follower, statistiche e guadagni da referral",
    "earn": "Guadagnare con le Units¹",
    "paid": "Pronostici a pagamento",
    "subscription": "Abbonamento a pagamento proprio",
    "individual": "Collaborazione individuale",
    "qualified": "Dopo la qualificazione",
    "share": "50% dei ricavi netti dei pronostici²",
    "unitNote": "Le Units sono diritti digitali d'uso in BetInsight. I lettori possono ricompensarti con Units acquistate verificate o referral sbloccate. Le ricompense ricevute possono essere vendute secondo le regole del mercato o usate per servizi abilitati.",
    "terms": "² Compenso dopo verifica e contratto; nessun guadagno garantito.",
    "communityHelp": "Condividi post gratuiti, costruisci uno storico e ottieni follower. I lettori possono ricompensarti volontariamente con Units; Units referral secondo le regole vigenti.",
    "notice": "Scegli la categoria adatta a te. Il compenso dipende dalla qualificazione, dal contratto e dall’utilizzo."
  },
  "fr": {
    "summary": "Comparer les catégories",
    "features": "Fonctionnalités",
    "communityShort": "Communauté",
    "professionalShort": "Professionnel",
    "profile": "Candidature, profil et pronostics gratuits",
    "referral": "Abonnés, statistiques et gains de parrainage",
    "earn": "Gagner de l’argent avec les Units¹",
    "paid": "Pronostics payants",
    "subscription": "Abonnement payant personnel",
    "individual": "Collaboration individuelle",
    "qualified": "Après qualification",
    "share": "50 % des recettes nettes des pronostics²",
    "unitNote": "Les Units sont des droits numériques d’utilisation au sein de BetInsight. Les lecteurs peuvent vous récompenser avec des Units achetées vérifiées ou de parrainage libérées. Les récompenses reçues peuvent être vendues selon les règles du marché ou utilisées pour les services éligibles.",
    "terms": "² Rémunération après examen et contrat ; aucun revenu garanti.",
    "communityHelp": "Partagez des publications gratuites, développez votre historique et vos abonnés. Les lecteurs peuvent vous récompenser volontairement avec des Units ; Units de parrainage selon les règles.",
    "notice": "Choisissez la catégorie qui vous convient. La rémunération dépend de la qualification, du contrat et de l’utilisation."
  },
  "nl": {
    "summary": "Categorieën vergelijken",
    "features": "Mogelijkheden",
    "communityShort": "Community",
    "professionalShort": "Professional",
    "profile": "Gratis aanmelding, profiel en gratis tips",
    "referral": "Volgers, statistieken en referral-inkomsten",
    "earn": "Geld verdienen met Units¹",
    "paid": "Betaalde tips",
    "subscription": "Eigen betaald abonnement",
    "individual": "Individuele samenwerking",
    "qualified": "Na kwalificatie",
    "share": "50% van de netto-omzet uit tips²",
    "unitNote": "Units zijn digitale gebruiksrechten binnen BetInsight. Lezers kunnen je belonen met geverifieerde gekochte of vrijgegeven referral-Units. Ontvangen beloningen kun je volgens de marktregels verkopen of gebruiken voor toegestane diensten.",
    "terms": "² Vergoeding na beoordeling en contract; geen gegarandeerde inkomsten.",
    "communityHelp": "Deel gratis berichten, bouw je statistieken en volgers op. Lezers kunnen je vrijwillig belonen met Units; referral-Units volgens de geldende regels.",
    "notice": "Kies de categorie die bij je past. De vergoeding hangt af van kwalificatie, contract en gebruik."
  },
  "zh-tw": {
    "summary": "比較類別",
    "features": "功能",
    "communityShort": "社群",
    "professionalShort": "專業",
    "profile": "免費申請、個人檔案及免費分析",
    "referral": "追蹤者、統計及推薦收益",
    "earn": "透過 Units 賺取收入¹",
    "paid": "付費分析",
    "subscription": "自有付費訂閱",
    "individual": "個別合作",
    "qualified": "符合資格後",
    "share": "分析淨收入的 50%²",
    "unitNote": "Units 為 BetInsight 系統內的數位使用權利。讀者可使用經驗證的購買 Units 或已解鎖的推薦 Units 獎勵你。收到的獎勵可依交易規則出售或使用符合資格的服務。",
    "terms": "² 通過審核及簽約後適用；不保證收益。",
    "communityHelp": "免費分享貼文、累積績效及追蹤者。讀者可自願使用 Units 獎勵你；推薦 Units 依適用規則取得。",
    "notice": "選擇適合你的類別。報酬取決於資格、合約及使用情況。"
  }
};
for(const [lang,copy] of Object.entries(comparison)){local[lang].communityHelp=copy.communityHelp;local[lang].notice=copy.notice;}
const compareTxt=k=>(comparison[i18n?.lang]||comparison.de)[k]||comparison.de[k];
const txt=k=>(local[i18n?.lang]||local.de)[k]||local.de[k];
let category='';
const el=(tag,attrs={},value='')=>{const node=document.createElement(tag);for(const [key,v] of Object.entries(attrs))node.setAttribute(key,v);if(value)node.textContent=value;return node};
const style=el('style',{},`
.tipster-path{margin:0 0 1.3rem;border:0;padding:0}.tipster-path legend{font-size:1.2rem;font-weight:700;margin-bottom:.75rem;color:inherit}
.tipster-path-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem}.tipster-mode{position:relative;min-width:0;border:1px solid #395469;border-radius:14px;padding:.9rem;background:#112337;display:flex;align-items:flex-start;gap:.5rem;color:#eff6ff;transition:border-color .15s}
.tipster-mode:has(input:checked){border-color:#39d7c3;box-shadow:0 0 0 1px #39d7c3;background:#12313c}.tipster-mode label{display:flex;align-items:flex-start;gap:.5rem;flex:1;cursor:pointer;font-weight:700;overflow-wrap:anywhere}.tipster-mode input{margin-top:.25em;accent-color:#36d7c3}
.tipster-help{position:relative;flex:none}.tipster-help button{border:1px solid #abc8de;border-radius:50%;width:1.6rem;height:1.6rem;color:#e8faff;background:transparent;font-weight:bold;cursor:pointer;padding:0}.tipster-help button:focus-visible{outline:2px solid #40e4cd}
.tipster-tooltip{display:none;position:absolute;z-index:20;top:calc(100% + .5rem);right:0;width:min(260px,70vw);max-width:calc(100vw - 3rem);background:#0c1c2e;color:#e6f6ff;border:1px solid #4e7187;border-radius:10px;padding:.75rem;box-shadow:0 8px 32px #0007;line-height:1.45;font-size:.88rem}.tipster-help:hover .tipster-tooltip,.tipster-help:focus-within .tipster-tooltip,.tipster-help.open .tipster-tooltip{display:block}
.tipster-path-note{margin-top:.9rem;line-height:1.55;color:#b9d1df}.tipster-path-status{font-weight:600}.tipster-path [hidden],#application [hidden]{display:none!important}.tipster-extra{margin-top:.25rem}.tipster-path input:focus-visible{outline:2px solid #40e4cd}
.tipster-compare{margin:.85rem 0 0;background:#112337;border:1px solid #395469;border-radius:12px;color:#eff6ff}.tipster-compare summary{cursor:pointer;font-weight:700;padding:.85rem 1rem;color:#70e8d6}.tipster-compare summary:focus-visible{outline:2px solid #40e4cd;outline-offset:3px}.tipster-compare-content{padding:0 .85rem .9rem}.tipster-compare-scroll{overflow-x:auto}.tipster-compare table{width:100%;border-collapse:collapse;font-size:.83rem;line-height:1.4;min-width:300px}.tipster-compare th,.tipster-compare td{border-bottom:1px solid #395469;padding:.6rem .4rem;text-align:center;overflow-wrap:anywhere}.tipster-compare th:first-child{text-align:left;width:40%}.tipster-compare th[scope=row]{font-weight:500}.tipster-compare .yes{color:#70e8d6;font-weight:700}.tipster-compare .no{color:#9bb0be}.tipster-compare p{color:#c2d5e2;font-size:.82rem;line-height:1.5;margin:.8rem 0 0}
@media(max-width:730px){.tipster-path-grid{grid-template-columns:1fr}.tipster-tooltip{position:static;width:100%;max-width:100%;margin-top:.4rem}.tipster-mode:has(.tipster-help.open){flex-wrap:wrap}.tipster-help.open{width:100%}}
`);document.head.append(style);
const picker=el('fieldset',{class:'tipster-path',id:'category-picker',disabled:''});
const legend=el('legend');picker.append(legend);const cards=el('div',{class:'tipster-path-grid'});picker.append(cards);
const controls={};
for(const key of categories){const card=el('div',{class:'tipster-mode'}),label=el('label',{for:'category-'+key}),radio=el('input',{type:'radio',name:'category',id:'category-'+key,value:key,required:''}),title=el('span'),help=el('div',{class:'tipster-help'}),button=el('button',{type:'button','aria-describedby':'help-'+key,'aria-expanded':'false'},'?'),bubble=el('div',{id:'help-'+key,class:'tipster-tooltip',role:'tooltip'});label.append(radio,title);help.append(button,bubble);card.append(label,help);cards.append(card);controls[key]={radio,title,button,bubble,help};button.addEventListener('click',()=>{const next=!help.classList.contains('open');for(const c of Object.values(controls)){c.help.classList.remove('open');c.button.setAttribute('aria-expanded','false')}help.classList.toggle('open',next);button.setAttribute('aria-expanded',String(next))});radio.addEventListener('change',()=>{category=key;syncCategory()});}
const detail=el('details',{class:'tipster-compare'}),summary=el('summary'),compareBody=el('div',{class:'tipster-compare-content'}),scroll=el('div',{class:'tipster-compare-scroll',tabindex:'0'}),table=el('table'),thead=el('thead'),tbody=el('tbody'),unitNote=el('p'),terms=el('p');scroll.append(table);table.append(thead,tbody);compareBody.append(scroll,unitNote,terms);detail.append(summary,compareBody);picker.append(detail);
const compareRows=[['profile',true,true],['referral',true,true],['earn',true,true],['paid',false,'share'],['subscription',false,'qualified'],['individual',false,true],['contract',false,true]];
function renderCompare(){
 summary.textContent=compareTxt('summary');scroll.setAttribute('aria-label',compareTxt('summary'));
 const heading=el('tr');for(const k of ['features','communityShort','professionalShort'])heading.append(el('th',{scope:'col'},compareTxt(k)));thead.replaceChildren(heading);
 tbody.replaceChildren(...compareRows.map(([label,...values])=>{const row=el('tr');row.append(el('th',{scope:'row'},(label==='contract'?txt(label):compareTxt(label))));for(const val of values){const td=el('td',{},typeof val==='boolean'?(val?'✓':'—'):compareTxt(val));if(typeof val==='boolean')td.className=val?'yes':'no';row.append(td)}return row}));
 unitNote.textContent='¹ '+compareTxt('unitNote');terms.textContent=compareTxt('terms');
}
const draftBox=document.querySelector('#draftBox'),subjectLabel=el('label',{for:'draftSubject'}),draftSubject=el('input',{id:'draftSubject',class:'form-control',readonly:''}),draftLink=draftBox.querySelector('a');draftBox.prepend(subjectLabel,draftSubject);
const note=el('p',{class:'tipster-path-note'});picker.append(note);form.insertBefore(picker,fields);
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const c of Object.values(controls)){c.help.classList.remove('open');c.button.setAttribute('aria-expanded','false')}});
const otherCheck=sports.find(s=>s.value==='other');
function extra(id,max){const wrap=el('div',{class:'full tipster-extra'}),label=el('label',{for:id}),input=el('input',{id,name:id,class:'form-control',maxlength:String(max)});wrap.append(label,input);return{wrap,label,input}}
const other=extra('otherSport',180);otherCheck.closest('fieldset').after(other.wrap);
const cooperation=extra('cooperation',600),roi=extra('roi',120);document.getElementById('message').closest('div').before(cooperation.wrap,roi.wrap);
function reveal(x,on,required=false){x.wrap.hidden=!on;x.input.disabled=!on;x.input.required=on&&required}
function syncCategory(){const comm=category==='community',pro=category==='professional';fields.disabled=!category;fields.hidden=!category;for(const id of ['experience','frequency','message'])document.getElementById(id).required=!comm;historyField.required=!comm&&!noHistory.checked;historyField.disabled=noHistory.checked;reveal(cooperation,pro);reveal(roi,pro);reveal(other,otherCheck.checked,true);note.textContent=category?txt(category+'Help'):txt('chooseFirst');}
function localizePaths(){renderCompare();subjectLabel.textContent=txt('subjectLabel');for(const key of ['eyebrow','benefitsTitle','shareLabel','benefitRevenue'])document.querySelector('[data-i18n="tipster.'+key+'"]').textContent=txt(key);legend.textContent=txt('choose');for(const key of categories){const c=controls[key];c.title.textContent=txt(key);c.bubble.textContent=txt(key+'Help');c.button.setAttribute('aria-label',txt(key)+': '+txt(key+'Help'))}other.label.textContent=txt('other');cooperation.label.textContent=txt('cooperation');roi.label.textContent=txt('roi');document.querySelector('[data-i18n="tipster.heroLead"]').textContent=txt('hero');document.querySelector('[data-i18n="tipster.model"]').textContent=txt('model');document.querySelector('[data-i18n="tipster.formLead"]').textContent=txt('notice');syncCategory();}
otherCheck.addEventListener('change',syncCategory);

function syncSports(){sports[0].required=!sports.some(x=>x.checked);reveal(other,otherCheck.checked,true)}
function syncHistory(){historyField.disabled=noHistory.checked;historyField.required=category!=='community'&&!noHistory.checked}
function syncLinks(){const code=String(i18n.lang||'en').toLowerCase(), l=['de','en','es','pt','it','fr','nl','zh-tw'].includes(code)?code:'en';const t=document.getElementById('tipsterTermsLink');if(t){t.href=l==='de'?'/de/agb/#rewards':'/'+l+'/terms/#rewards';t.textContent=({de:'AGB und Belohnungen',en:'Terms and rewards',es:'Condiciones y recompensas',pt:'Termos e recompensas',it:'Termini e ricompense',fr:'Conditions et récompenses',nl:'Voorwaarden en beloningen','zh-tw':'條款與獎勵'})[l];}const url=new URL('/',location.href);url.searchParams.set('lang',i18n.lang);for(const id of ['home','back'])document.getElementById(id).href=url.href;}
function apply(){document.title='BetInsight – '+i18n.t('tipster.title');language.setAttribute('aria-label',i18n.t('tipster.languageLabel'));syncLinks();localizePaths();if(validated)result.textContent=i18n.t('tipster.done')}
sports.forEach(x=>x.addEventListener('change',syncSports));noHistory.addEventListener('change',syncHistory);
form.addEventListener('input',()=>{validated=false;result.textContent='';document.querySelector('#draftBox').hidden=true;document.querySelector('#draft').value='';draftSubject.value='';draftLink.href='mailto:betinsight.club@gmail.com'});
form.addEventListener('submit',e=>{
 e.preventDefault();syncSports();if(!category||!form.reportValidity())return;
 const d=new FormData(form), t=k=>i18n.t('tipster.'+k);
 const value=k=>String(d.get(k)||'').trim();
 const categoryCode=category.toUpperCase(), subject='BetInsight | '+categoryCode+' | Tipster application';
 const lines=[subject, 'APPLICATION CATEGORY: '+categoryCode, 'Form locale: '+i18n.lang,txt('category')+': '+txt(category)+' ['+category+']', ...['name','alias','email','country','contactLanguage','languages','experience','frequency'].map(k=>t(k)+': '+value(k)),t('sports')+': '+d.getAll('sports').map(k=>k==='other'?t(k)+': '+value('otherSport'):t(k)).join(', '),...(['professional'].includes(category)?[txt('cooperation')+': '+value('cooperation'),txt('roi')+': '+value('roi')]:[]),t('history')+': '+(noHistory.checked?t('noHistory'):value('history')),t('profile')+': '+value('profile'),t('message')+': '+value('message'),t('confirm'),t('privacyAck')];
 const body=lines.join('\r\n');validated=true;result.textContent=t('done');document.querySelector('#draft').value=body;document.querySelector('#draftBox').hidden=false;
 draftSubject.value=subject;const subjectUrl='mailto:betinsight.club@gmail.com?subject='+encodeURIComponent(subject);const url=subjectUrl+'&body='+encodeURIComponent(body);draftLink.href=url.length<=1800?url:subjectUrl;
 if(url.length<=1800)location.href=url;
});
try{
 i18n=await initI18n();language.replaceChildren(...i18n.languages.map(x=>new Option(x.label,x.code)));language.value=i18n.lang;apply();syncSports();syncHistory();picker.disabled=false;syncCategory();language.disabled=false;
 language.addEventListener('change',async()=>{validated=false;result.textContent='';document.querySelector('#draftBox').hidden=true;document.querySelector('#draft').value='';draftSubject.value='';draftLink.href='mailto:betinsight.club@gmail.com';language.disabled=true;picker.disabled=true;fields.disabled=true;try{const url=new URL(location.href);url.searchParams.set('lang',language.value);window.history.replaceState(null,'',url);try{localStorage.setItem('betinsight_language',language.value)}catch{}i18n=await initI18n();apply()}catch(err){console.error(err);location.reload();return}picker.disabled=false;syncCategory();language.disabled=false});
}catch(err){console.error(err);result.textContent='Language loading failed. No data sent.'}

const art=document.querySelector('.hero-art');if(art&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');art.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')});art.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','50%');art.style.setProperty('--my','50%')})}
