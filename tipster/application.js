import { initI18n } from '../i18n/runtime.js';
const form=document.querySelector('#application'), fields=document.querySelector('#fields'), language=document.querySelector('#language'), result=document.querySelector('#result'), historyField=document.querySelector('#history'), noHistory=document.querySelector('#noHistory'), sports=[...form.querySelectorAll('[name=sports]')];
let i18n, validated=false;

const categories=['community','partner','professional'];
const local={
  "de": {
    "choose": "Wähle deine Zusammenarbeit",
    "community": "Community-Tippgeber",
    "communityHelp": "Kostenlose Tipps im Trainerprofil teilen, Follower und Statistik aufbauen. Referral-Units nach den bestehenden Regeln; freiwillige Unterstützung ist geplant.",
    "partner": "Partner-Tippgeber",
    "partnerHelp": "Nach Prüfung und Vertrag kostenpflichtige Tipps anbieten. Bestehende Kanäle weiterführen; Vergütung nach tatsächlichem Umsatz.",
    "professional": "Professioneller Tippgeber",
    "professionalHelp": "Individuelle Zusammenarbeit mit Vertrag und dokumentierter Leistung. Vergütung nach vereinbarten Konditionen; Abos nach Qualifikation.",
    "other": "Sonstige Sportart(en)",
    "cooperation": "Gewünschtes Kooperationsmodell (optional)",
    "roi": "Dokumentierter ROI (optional)",
    "hero": "Drei Wege: Community, Partner oder Professional. Keine Aufnahmegebühr.",
    "model": "Kostenlos starten; bezahlte Angebote erst nach Freigabe. 50 % der vereinbarten Erlöse bei qualifizierter Zusammenarbeit.",
    "category": "Kategorie",
    "chooseFirst": "Bitte wähle zuerst eine Kategorie.",
    "notice": "Community-Unterstützung geplant; keine garantierten Einnahmen.",
    "path": "Dein Bewerbungsweg"
  },
  "en": {
    "choose": "Choose your collaboration",
    "community": "Community tipster",
    "communityHelp": "Share free tips on your trainer profile and build followers and a track record. Referral Units under existing rules; voluntary support is planned.",
    "partner": "Partner tipster",
    "partnerHelp": "Offer paid tips after review and contract. Keep your existing channels; earnings depend on actual sales.",
    "professional": "Professional tipster",
    "professionalHelp": "Individual cooperation with a contract and documented performance. Compensation under agreed terms; subscriptions after qualification.",
    "other": "Other sport(s)",
    "cooperation": "Preferred cooperation model (optional)",
    "roi": "Documented ROI (optional)",
    "hero": "Three paths: Community, Partner or Professional. No joining fee.",
    "model": "Start free; paid offers after approval. 50% of agreed revenue for eligible partnerships.",
    "category": "Category",
    "chooseFirst": "Please choose a category first.",
    "notice": "Community support is planned; no guaranteed earnings.",
    "path": "Your application path"
  },
  "es": {
    "choose": "Elige tu modalidad de colaboración",
    "community": "Pronosticador de la comunidad",
    "communityHelp": "Comparte pronósticos gratuitos en tu perfil de entrenador y reúne seguidores e historial. Units de referidos según las reglas vigentes; apoyo voluntario previsto.",
    "partner": "Pronosticador asociado",
    "partnerHelp": "Ofrece pronósticos de pago tras revisión y contrato. Mantén tus canales; ingresos según ventas reales.",
    "professional": "Pronosticador profesional",
    "professionalHelp": "Colaboración individual con contrato y rendimiento documentado. Remuneración según acuerdo; suscripciones tras cumplir requisitos.",
    "other": "Otro(s) deporte(s)",
    "cooperation": "Modelo de colaboración preferido (opcional)",
    "roi": "ROI documentado (opcional)",
    "hero": "Tres vías: Comunidad, Asociado o Profesional. Sin cuota de entrada.",
    "model": "Empieza gratis; ofertas de pago tras aprobación. 50 % de los ingresos acordados en colaboraciones aptas.",
    "category": "Categoría",
    "chooseFirst": "Selecciona primero una categoría.",
    "notice": "Apoyo comunitario previsto; sin ingresos garantizados.",
    "path": "Tu modalidad de solicitud"
  },
  "pt": {
    "choose": "Escolha sua modalidade de colaboração",
    "community": "Analista da comunidade",
    "communityHelp": "Compartilhe palpites gratuitos no perfil de treinador e desenvolva seguidores e histórico. Units de indicação conforme as regras atuais; apoio voluntário previsto.",
    "partner": "Analista parceiro",
    "partnerHelp": "Ofereça palpites pagos após avaliação e contrato. Mantenha seus canais; ganhos conforme vendas reais.",
    "professional": "Analista profissional",
    "professionalHelp": "Colaboração individual com contrato e desempenho documentado. Remuneração conforme acordo; assinaturas após qualificação.",
    "other": "Outro(s) esporte(s)",
    "cooperation": "Modelo de colaboração desejado (opcional)",
    "roi": "ROI documentado (opcional)",
    "hero": "Três caminhos: Comunidade, Parceiro ou Profissional. Sem taxa de adesão.",
    "model": "Comece gratuitamente; ofertas pagas após aprovação. 50% da receita acordada em parcerias elegíveis.",
    "category": "Categoria",
    "chooseFirst": "Escolha uma categoria primeiro.",
    "notice": "Apoio da comunidade previsto; sem ganhos garantidos.",
    "path": "Sua modalidade de inscrição"
  },
  "it": {
    "choose": "Scegli la modalità di collaborazione",
    "community": "Tipster della community",
    "communityHelp": "Condividi pronostici gratuiti sul profilo allenatore, costruisci un seguito e uno storico. Units referral secondo le regole attuali; supporto volontario previsto.",
    "partner": "Tipster partner",
    "partnerHelp": "Offri pronostici a pagamento dopo verifica e contratto. Mantieni i tuoi canali; compensi in base alle vendite effettive.",
    "professional": "Tipster professionista",
    "professionalHelp": "Collaborazione individuale con contratto e risultati documentati. Compensi concordati; abbonamenti dopo la qualificazione.",
    "other": "Altro/i sport",
    "cooperation": "Modello di collaborazione preferito (facoltativo)",
    "roi": "ROI documentato (facoltativo)",
    "hero": "Tre percorsi: Community, Partner o Professionista. Nessuna quota di iscrizione.",
    "model": "Inizia gratuitamente; offerte a pagamento dopo approvazione. 50% dei ricavi concordati per collaborazioni idonee.",
    "category": "Categoria",
    "chooseFirst": "Prima seleziona una categoria.",
    "notice": "Supporto della community previsto; nessun guadagno garantito.",
    "path": "Il tuo percorso di candidatura"
  },
  "fr": {
    "choose": "Choisissez votre collaboration",
    "community": "Pronostiqueur communautaire",
    "communityHelp": "Publiez des pronostics gratuits sur votre profil d'entraîneur et développez vos abonnés et votre historique. Units de parrainage selon les règles actuelles ; soutien volontaire prévu.",
    "partner": "Pronostiqueur partenaire",
    "partnerHelp": "Proposez des pronostics payants après examen et contrat. Gardez vos canaux ; rémunération selon les ventes réelles.",
    "professional": "Pronostiqueur professionnel",
    "professionalHelp": "Collaboration individuelle avec contrat et résultats documentés. Rémunération convenue ; abonnements après qualification.",
    "other": "Autre(s) sport(s)",
    "cooperation": "Modèle de collaboration souhaité (facultatif)",
    "roi": "ROI documenté (facultatif)",
    "hero": "Trois parcours : Communauté, Partenaire ou Professionnel. Sans frais d'adhésion.",
    "model": "Commencez gratuitement ; offres payantes après validation. 50 % des revenus convenus pour les partenariats éligibles.",
    "category": "Catégorie",
    "chooseFirst": "Choisissez d'abord une catégorie.",
    "notice": "Soutien communautaire prévu ; aucun revenu garanti.",
    "path": "Votre parcours de candidature"
  },
  "nl": {
    "choose": "Kies je samenwerking",
    "community": "Community-tipgever",
    "communityHelp": "Deel gratis tips op je trainersprofiel en bouw volgers en een statistiek op. Referral-Units volgens de huidige regels; vrijwillige steun is gepland.",
    "partner": "Partner-tipgever",
    "partnerHelp": "Bied betaalde tips aan na beoordeling en contract. Behoud je kanalen; vergoeding op basis van werkelijke verkoop.",
    "professional": "Professionele tipgever",
    "professionalHelp": "Individuele samenwerking met contract en gedocumenteerde prestaties. Vergoeding volgens afspraak; abonnementen na kwalificatie.",
    "other": "Andere sport(en)",
    "cooperation": "Gewenst samenwerkingsmodel (optioneel)",
    "roi": "Gedocumenteerde ROI (optioneel)",
    "hero": "Drie routes: Community, Partner of Professional. Geen inschrijfkosten.",
    "model": "Begin gratis; betaalde aanbiedingen na goedkeuring. 50% van de afgesproken omzet voor passende samenwerkingen.",
    "category": "Categorie",
    "chooseFirst": "Kies eerst een categorie.",
    "notice": "Community-ondersteuning gepland; geen gegarandeerde inkomsten.",
    "path": "Je aanmeldroute"
  },
  "zh-tw": {
    "choose": "選擇合作方式",
    "community": "社群預測分析師",
    "communityHelp": "在教練個人檔案免費分享分析，累積追蹤者與績效紀錄。推薦 Units 依現行規則取得；自願支持功能尚在規劃。",
    "partner": "合作預測分析師",
    "partnerHelp": "通過審核並簽約後提供付費分析。保留原有管道，報酬依實際銷售而定。",
    "professional": "專業預測分析師",
    "professionalHelp": "透過合約及可驗證績效進行個別合作。報酬依約定條件；符合資格後可提供訂閱。",
    "other": "其他運動項目",
    "cooperation": "期望合作模式（選填）",
    "roi": "有紀錄的投資報酬率（選填）",
    "hero": "三種方式：社群、合作或專業。免加入費。",
    "model": "免費開始；核准後才可提供付費服務。符合資格的合作可獲約定收入的 50%。",
    "category": "類別",
    "chooseFirst": "請先選擇類別。",
    "notice": "社群支持功能尚在規劃；不保證收入。",
    "path": "您的申請方式"
  }
};
const comparison={
  "de": {
    "summary": "Kategorien vergleichen",
    "features": "Möglichkeiten",
    "communityShort": "Community",
    "partnerShort": "Partner",
    "professionalShort": "Professional",
    "profile": "Kostenlose Bewerbung, Profil & Gratis-Tipps",
    "referral": "Follower, Statistik & Referral-Verdienst",
    "earn": "Geld verdienen mit Units¹",
    "paid": "Kostenpflichtige Tipps",
    "subscription": "Eigenes kostenpflichtiges Abo",
    "individual": "Individuelle Kooperation",
    "qualified": "Nach Qualifikation",
    "share": "50 % vom Nettotippumsatz²",
    "unitNote": "Units sind die interne Währung von BetInsight. Nach Freischaltung können dich Leser freiwillig mit gekauften oder freigegebenen verdienten Units unterstützen. Diese kannst du nach den Bedingungen der Wechselstube verkaufen oder auf der Plattform verwenden.",
    "terms": "² Vergütung nach Prüfung und Vertrag; keine garantierten Einnahmen.",
    "communityHelp": "Teile kostenlose Tipps, gewinne Follower und verdiene Referral-Units nach den geltenden Regeln. Leser können dich nach Freischaltung auch mit Units unterstützen.",
    "notice": "Wähle die Kategorie, die zu dir passt. Die Vergütung richtet sich nach Qualifikation, Vertrag und Nutzung."
  },
  "en": {
    "summary": "Compare categories",
    "features": "Features",
    "communityShort": "Community",
    "partnerShort": "Partner",
    "professionalShort": "Professional",
    "profile": "Free application, profile & free tips",
    "referral": "Followers, statistics & referral earnings",
    "earn": "Earn money with Units¹",
    "paid": "Paid tips",
    "subscription": "Own paid subscription",
    "individual": "Individual cooperation",
    "qualified": "After qualification",
    "share": "50% of net tip revenue²",
    "unitNote": "Units are BetInsight’s internal currency. Once the feature is enabled, readers can voluntarily support you with purchased or released earned Units. You can sell eligible Units under the exchange rules or use them on the platform.",
    "terms": "² Compensation after review and contract; no guaranteed earnings.",
    "communityHelp": "Share free tips, gain followers and earn referral Units under the applicable rules. Once enabled, readers can also support you with Units.",
    "notice": "Choose the category that suits you. Compensation depends on qualification, contract and usage."
  },
  "es": {
    "summary": "Comparar categorías",
    "features": "Funciones",
    "communityShort": "Comunidad",
    "partnerShort": "Asociado",
    "professionalShort": "Profesional",
    "profile": "Solicitud, perfil y pronósticos gratuitos",
    "referral": "Seguidores, estadísticas e ingresos por referidos",
    "earn": "Ganar dinero con Units¹",
    "paid": "Pronósticos de pago",
    "subscription": "Suscripción de pago propia",
    "individual": "Colaboración individual",
    "qualified": "Tras cumplir requisitos",
    "share": "50 % de ingresos netos por pronósticos²",
    "unitNote": "Las Units son la moneda interna de BetInsight. Una vez habilitada la función, los lectores podrán apoyarte voluntariamente con Units compradas o ganadas y liberadas. Puedes vender las Units aptas según las reglas del mercado o utilizarlas en la plataforma.",
    "terms": "² Remuneración tras revisión y contrato; sin ingresos garantizados.",
    "communityHelp": "Comparte pronósticos gratuitos, gana seguidores y obtén Units por referidos según las reglas vigentes. Una vez habilitada la función, los lectores también podrán apoyarte con Units.",
    "notice": "Elige la categoría que más te convenga. La remuneración depende de los requisitos, el contrato y el uso."
  },
  "pt": {
    "summary": "Comparar categorias",
    "features": "Recursos",
    "communityShort": "Comunidade",
    "partnerShort": "Parceiro",
    "professionalShort": "Profissional",
    "profile": "Inscrição, perfil e palpites gratuitos",
    "referral": "Seguidores, estatísticas e ganhos por indicação",
    "earn": "Ganhar dinheiro com Units¹",
    "paid": "Palpites pagos",
    "subscription": "Assinatura paga própria",
    "individual": "Colaboração individual",
    "qualified": "Após qualificação",
    "share": "50% da receita líquida dos palpites²",
    "unitNote": "Units são a moeda interna da BetInsight. Depois de habilitado o recurso, leitores poderão apoiar você voluntariamente com Units compradas ou ganhas e liberadas. Você pode vender Units elegíveis conforme as regras do mercado ou usá-las na plataforma.",
    "terms": "² Remuneração após avaliação e contrato; sem ganhos garantidos.",
    "communityHelp": "Compartilhe palpites gratuitos, ganhe seguidores e receba Units de indicação conforme as regras vigentes. Após a habilitação, leitores também poderão apoiar você com Units.",
    "notice": "Escolha a categoria que mais combina com você. A remuneração depende da qualificação, do contrato e do uso."
  },
  "it": {
    "summary": "Confronta le categorie",
    "features": "Funzionalità",
    "communityShort": "Community",
    "partnerShort": "Partner",
    "professionalShort": "Professionista",
    "profile": "Candidatura, profilo e pronostici gratuiti",
    "referral": "Follower, statistiche e guadagni da referral",
    "earn": "Guadagnare con le Units¹",
    "paid": "Pronostici a pagamento",
    "subscription": "Abbonamento a pagamento proprio",
    "individual": "Collaborazione individuale",
    "qualified": "Dopo la qualificazione",
    "share": "50% dei ricavi netti dei pronostici²",
    "unitNote": "Le Units sono la valuta interna di BetInsight. Una volta attivata la funzione, i lettori potranno sostenerti volontariamente con Units acquistate o guadagnate e sbloccate. Puoi vendere le Units idonee secondo le regole del mercato o usarle sulla piattaforma.",
    "terms": "² Compenso dopo verifica e contratto; nessun guadagno garantito.",
    "communityHelp": "Condividi pronostici gratuiti, ottieni follower e guadagna Units referral secondo le regole vigenti. Dopo l’attivazione, i lettori potranno sostenerti anche con le Units.",
    "notice": "Scegli la categoria adatta a te. Il compenso dipende dalla qualificazione, dal contratto e dall’utilizzo."
  },
  "fr": {
    "summary": "Comparer les catégories",
    "features": "Fonctionnalités",
    "communityShort": "Communauté",
    "partnerShort": "Partenaire",
    "professionalShort": "Professionnel",
    "profile": "Candidature, profil et pronostics gratuits",
    "referral": "Abonnés, statistiques et gains de parrainage",
    "earn": "Gagner de l’argent avec les Units¹",
    "paid": "Pronostics payants",
    "subscription": "Abonnement payant personnel",
    "individual": "Collaboration individuelle",
    "qualified": "Après qualification",
    "share": "50 % des recettes nettes des pronostics²",
    "unitNote": "Les Units sont la monnaie interne de BetInsight. Une fois la fonction activée, les lecteurs pourront vous soutenir volontairement avec des Units achetées ou gagnées et débloquées. Vous pouvez vendre les Units admissibles selon les règles du marché ou les utiliser sur la plateforme.",
    "terms": "² Rémunération après examen et contrat ; aucun revenu garanti.",
    "communityHelp": "Partagez des pronostics gratuits, gagnez des abonnés et des Units de parrainage selon les règles en vigueur. Après activation, les lecteurs pourront aussi vous soutenir avec des Units.",
    "notice": "Choisissez la catégorie qui vous convient. La rémunération dépend de la qualification, du contrat et de l’utilisation."
  },
  "nl": {
    "summary": "Categorieën vergelijken",
    "features": "Mogelijkheden",
    "communityShort": "Community",
    "partnerShort": "Partner",
    "professionalShort": "Professional",
    "profile": "Gratis aanmelding, profiel en gratis tips",
    "referral": "Volgers, statistieken en referral-inkomsten",
    "earn": "Geld verdienen met Units¹",
    "paid": "Betaalde tips",
    "subscription": "Eigen betaald abonnement",
    "individual": "Individuele samenwerking",
    "qualified": "Na kwalificatie",
    "share": "50% van de netto-omzet uit tips²",
    "unitNote": "Units zijn de interne valuta van BetInsight. Zodra de functie actief is, kunnen lezers je vrijwillig steunen met gekochte of vrijgegeven verdiende Units. Je kunt toegestane Units volgens de regels van de marktplaats verkopen of op het platform gebruiken.",
    "terms": "² Vergoeding na beoordeling en contract; geen gegarandeerde inkomsten.",
    "communityHelp": "Deel gratis tips, krijg volgers en verdien referral-Units volgens de geldende regels. Na activering kunnen lezers je ook met Units steunen.",
    "notice": "Kies de categorie die bij je past. De vergoeding hangt af van kwalificatie, contract en gebruik."
  },
  "zh-tw": {
    "summary": "比較類別",
    "features": "功能",
    "communityShort": "社群",
    "partnerShort": "合作",
    "professionalShort": "專業",
    "profile": "免費申請、個人檔案及免費分析",
    "referral": "追蹤者、統計及推薦收益",
    "earn": "透過 Units 賺取收入¹",
    "paid": "付費分析",
    "subscription": "自有付費訂閱",
    "individual": "個別合作",
    "qualified": "符合資格後",
    "share": "分析淨收入的 50%²",
    "unitNote": "Units 是 BetInsight 的平台內部貨幣。功能啟用後，讀者可以自願使用已購買或已解鎖的獎勵 Units 支持你。符合條件的 Units 可依交易市場規則出售，或在平台上使用。",
    "terms": "² 通過審核及簽約後適用；不保證收益。",
    "communityHelp": "分享免費分析、累積追蹤者，並依現行規則獲得推薦 Units。功能啟用後，讀者亦可使用 Units 支持你。",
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
.tipster-path-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.tipster-mode{position:relative;min-width:0;border:1px solid #395469;border-radius:14px;padding:.9rem;background:#112337;display:flex;align-items:flex-start;gap:.5rem;color:#eff6ff;transition:border-color .15s}
.tipster-mode:has(input:checked){border-color:#39d7c3;box-shadow:0 0 0 1px #39d7c3;background:#12313c}.tipster-mode label{display:flex;align-items:flex-start;gap:.5rem;flex:1;cursor:pointer;font-weight:700;overflow-wrap:anywhere}.tipster-mode input{margin-top:.25em;accent-color:#36d7c3}
.tipster-help{position:relative;flex:none}.tipster-help button{border:1px solid #abc8de;border-radius:50%;width:1.6rem;height:1.6rem;color:#e8faff;background:transparent;font-weight:bold;cursor:pointer;padding:0}.tipster-help button:focus-visible{outline:2px solid #40e4cd}
.tipster-tooltip{display:none;position:absolute;z-index:20;top:calc(100% + .5rem);right:0;width:min(260px,70vw);max-width:calc(100vw - 3rem);background:#0c1c2e;color:#e6f6ff;border:1px solid #4e7187;border-radius:10px;padding:.75rem;box-shadow:0 8px 32px #0007;line-height:1.45;font-size:.88rem}.tipster-help:hover .tipster-tooltip,.tipster-help:focus-within .tipster-tooltip,.tipster-help.open .tipster-tooltip{display:block}
.tipster-path-note{margin-top:.9rem;line-height:1.55;color:#b9d1df}.tipster-path-status{font-weight:600}.tipster-path [hidden],#application [hidden]{display:none!important}.tipster-extra{margin-top:.25rem}.tipster-path input:focus-visible{outline:2px solid #40e4cd}
.tipster-compare{margin:.85rem 0 0;background:#112337;border:1px solid #395469;border-radius:12px;color:#eff6ff}.tipster-compare summary{cursor:pointer;font-weight:700;padding:.85rem 1rem;color:#70e8d6}.tipster-compare summary:focus-visible{outline:2px solid #40e4cd;outline-offset:3px}.tipster-compare-content{padding:0 .85rem .9rem}.tipster-compare-scroll{overflow-x:auto}.tipster-compare table{width:100%;border-collapse:collapse;font-size:.83rem;line-height:1.4;min-width:400px}.tipster-compare th,.tipster-compare td{border-bottom:1px solid #395469;padding:.6rem .4rem;text-align:center;overflow-wrap:anywhere}.tipster-compare th:first-child{text-align:left;width:40%}.tipster-compare th[scope=row]{font-weight:500}.tipster-compare .yes{color:#70e8d6;font-weight:700}.tipster-compare .no{color:#9bb0be}.tipster-compare p{color:#c2d5e2;font-size:.82rem;line-height:1.5;margin:.8rem 0 0}
@media(max-width:730px){.tipster-path-grid{grid-template-columns:1fr}.tipster-tooltip{position:static;width:100%;max-width:100%;margin-top:.4rem}.tipster-mode:has(.tipster-help.open){flex-wrap:wrap}.tipster-help.open{width:100%}}
`);document.head.append(style);
const picker=el('fieldset',{class:'tipster-path',id:'category-picker',disabled:''});
const legend=el('legend');picker.append(legend);const cards=el('div',{class:'tipster-path-grid'});picker.append(cards);
const controls={};
for(const key of categories){const card=el('div',{class:'tipster-mode'}),label=el('label',{for:'category-'+key}),radio=el('input',{type:'radio',name:'category',id:'category-'+key,value:key,required:''}),title=el('span'),help=el('div',{class:'tipster-help'}),button=el('button',{type:'button','aria-describedby':'help-'+key,'aria-expanded':'false'},'?'),bubble=el('div',{id:'help-'+key,class:'tipster-tooltip',role:'tooltip'});label.append(radio,title);help.append(button,bubble);card.append(label,help);cards.append(card);controls[key]={radio,title,button,bubble,help};button.addEventListener('click',()=>{const next=!help.classList.contains('open');for(const c of Object.values(controls)){c.help.classList.remove('open');c.button.setAttribute('aria-expanded','false')}help.classList.toggle('open',next);button.setAttribute('aria-expanded',String(next))});radio.addEventListener('change',()=>{category=key;syncCategory()});}
const detail=el('details',{class:'tipster-compare'}),summary=el('summary'),compareBody=el('div',{class:'tipster-compare-content'}),scroll=el('div',{class:'tipster-compare-scroll',tabindex:'0'}),table=el('table'),thead=el('thead'),tbody=el('tbody'),unitNote=el('p'),terms=el('p');scroll.append(table);table.append(thead,tbody);compareBody.append(scroll,unitNote,terms);detail.append(summary,compareBody);picker.append(detail);
const compareRows=[['profile',true,true,true],['referral',true,true,true],['earn',true,true,true],['paid',false,'share','share'],['subscription',false,'qualified','qualified'],['individual',false,false,true]];
function renderCompare(){
 summary.textContent=compareTxt('summary');scroll.setAttribute('aria-label',compareTxt('summary'));
 const heading=el('tr');for(const k of ['features','communityShort','partnerShort','professionalShort'])heading.append(el('th',{scope:'col'},compareTxt(k)));thead.replaceChildren(heading);
 tbody.replaceChildren(...compareRows.map(([label,...values])=>{const row=el('tr');row.append(el('th',{scope:'row'},compareTxt(label)));for(const val of values){const td=el('td',{},typeof val==='boolean'?(val?'✓':'—'):compareTxt(val));if(typeof val==='boolean')td.className=val?'yes':'no';row.append(td)}return row}));
 unitNote.textContent='¹ '+compareTxt('unitNote');terms.textContent=compareTxt('terms');
}
const note=el('p',{class:'tipster-path-note'});picker.append(note);form.insertBefore(picker,fields);
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const c of Object.values(controls)){c.help.classList.remove('open');c.button.setAttribute('aria-expanded','false')}});
const otherCheck=sports.find(s=>s.value==='other');
function extra(id,max){const wrap=el('div',{class:'full tipster-extra'}),label=el('label',{for:id}),input=el('input',{id,name:id,class:'form-control',maxlength:String(max)});wrap.append(label,input);return{wrap,label,input}}
const other=extra('otherSport',180);otherCheck.closest('fieldset').after(other.wrap);
const cooperation=extra('cooperation',600),roi=extra('roi',120);document.getElementById('message').closest('div').before(cooperation.wrap,roi.wrap);
function reveal(x,on,required=false){x.wrap.hidden=!on;x.input.disabled=!on;x.input.required=on&&required}
function syncCategory(){const comm=category==='community',pro=category==='professional';fields.disabled=!category;fields.hidden=!category;for(const id of ['experience','frequency','message'])document.getElementById(id).required=!comm;historyField.required=!comm&&!noHistory.checked;historyField.disabled=noHistory.checked;reveal(cooperation,pro);reveal(roi,pro);reveal(other,otherCheck.checked,true);note.textContent=category?txt(category+'Help'):txt('chooseFirst');}
function localizePaths(){renderCompare();legend.textContent=txt('choose');for(const key of categories){const c=controls[key];c.title.textContent=txt(key);c.bubble.textContent=txt(key+'Help');c.button.setAttribute('aria-label',txt(key)+': '+txt(key+'Help'))}other.label.textContent=txt('other');cooperation.label.textContent=txt('cooperation');roi.label.textContent=txt('roi');document.querySelector('[data-i18n="tipster.heroLead"]').textContent=txt('hero');document.querySelector('[data-i18n="tipster.model"]').textContent=txt('model');document.querySelector('[data-i18n="tipster.formLead"]').textContent=txt('notice');syncCategory();}
otherCheck.addEventListener('change',syncCategory);

function syncSports(){sports[0].required=!sports.some(x=>x.checked);reveal(other,otherCheck.checked,true)}
function syncHistory(){historyField.disabled=noHistory.checked;historyField.required=category!=='community'&&!noHistory.checked}
function syncLinks(){const url=new URL('/',location.href);url.searchParams.set('lang',i18n.lang);for(const id of ['home','back'])document.getElementById(id).href=url.href;}
function apply(){document.title='BetInsight – '+i18n.t('tipster.title');language.setAttribute('aria-label',i18n.t('tipster.languageLabel'));syncLinks();localizePaths();if(validated)result.textContent=i18n.t('tipster.done')}
sports.forEach(x=>x.addEventListener('change',syncSports));noHistory.addEventListener('change',syncHistory);
form.addEventListener('input',()=>{validated=false;result.textContent='';document.querySelector('#draftBox').hidden=true;document.querySelector('#draft').value=''});
form.addEventListener('submit',e=>{
 e.preventDefault();syncSports();if(!category||!form.reportValidity())return;
 const d=new FormData(form), t=k=>i18n.t('tipster.'+k);
 const value=k=>String(d.get(k)||'').trim();
 const lines=['BetInsight – Tipster application', 'Form locale: '+i18n.lang,txt('category')+': '+txt(category)+' ['+category+']', ...['name','alias','email','country','contactLanguage','languages','experience','frequency'].map(k=>t(k)+': '+value(k)),t('sports')+': '+d.getAll('sports').map(k=>k==='other'?t(k)+': '+value('otherSport'):t(k)).join(', '),...(['professional'].includes(category)?[txt('cooperation')+': '+value('cooperation'),txt('roi')+': '+value('roi')]:[]),t('history')+': '+(noHistory.checked?t('noHistory'):value('history')),t('profile')+': '+value('profile'),t('message')+': '+value('message'),t('confirm'),t('privacyAck')];
 const body=lines.join('\r\n');validated=true;result.textContent=t('done');document.querySelector('#draft').value=body;document.querySelector('#draftBox').hidden=false;
 const url='mailto:betinsight.club@gmail.com?subject='+encodeURIComponent('BetInsight – Tipster application')+'&body='+encodeURIComponent(body);
 if(url.length<=1800)location.href=url;
});
try{
 i18n=await initI18n();language.replaceChildren(...i18n.languages.map(x=>new Option(x.label,x.code)));language.value=i18n.lang;apply();syncSports();syncHistory();picker.disabled=false;syncCategory();language.disabled=false;
 language.addEventListener('change',async()=>{validated=false;result.textContent='';document.querySelector('#draftBox').hidden=true;document.querySelector('#draft').value='';language.disabled=true;picker.disabled=true;fields.disabled=true;try{const url=new URL(location.href);url.searchParams.set('lang',language.value);window.history.replaceState(null,'',url);try{localStorage.setItem('betinsight_language',language.value)}catch{}i18n=await initI18n();apply()}catch(err){console.error(err);location.reload();return}picker.disabled=false;syncCategory();language.disabled=false});
}catch(err){console.error(err);result.textContent='Language loading failed. No data sent.'}

const art=document.querySelector('.hero-art');if(art&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');art.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')});art.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','50%');art.style.setProperty('--my','50%')})}
