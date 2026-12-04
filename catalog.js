const EXTRA_GAMES=[
{id:"g001",name:"2048",icon:"🧩",desc:"Slå ihop brickor och nå 2048."},
{id:"g002",name:"Minröjaren",icon:"💣",desc:"Hitta alla säkra rutor utan att träffa minor."},
{id:"g003",name:"Sudoku mini",icon:"🔢",desc:"Fyll 4×4-rutnätet med siffrorna 1–4."},
{id:"g004",name:"Tre i rad",icon:"⭕",desc:"Två spelare turas om att få tre i rad."},
{id:"g005",name:"Memory",icon:"🧠",desc:"Hitta alla åtta matchande par."},
{id:"g006",name:"Reaktionstest",icon:"⚡",desc:"Mät hur snabbt du reagerar på grönt ljus."},
{id:"g007",name:"Gissa talet",icon:"🎯",desc:"Hitta det hemliga talet mellan 1 och 100."},
{id:"g008",name:"Tärningsduell",icon:"🎲",desc:"Slå högre än datorn."},
{id:"g009",name:"Mattesprint",icon:"➗",desc:"Lös tio multiplikationstal så snabbt du kan."},
{id:"g010",name:"Bokstavskaos",icon:"🔤",desc:"Ordna bokstäverna till rätt ord."},
{id:"g011",name:"Hänga gubbe",icon:"🪢",desc:"Gissa det hemliga ordet bokstav för bokstav."},
{id:"g012",name:"Simon säger",icon:"🌈",desc:"Kom ihåg färgsekvensen och upprepa den."},
{id:"g013",name:"Allmänbildningsquiz",icon:"❓",desc:"Svara rätt på fem kunskapsfrågor."},
{id:"g014",name:"Klickarkungen",icon:"👆",desc:"Samla så många klick du kan på tio sekunder."},
{id:"g015",name:"Skrivrace",icon:"⌨️",desc:"Skriv meningen korrekt och slå klockan."}
];
const EXTRA_TOOLS=[
{id:"t01",name:"Åldersräknare",icon:"🎂",desc:"Räkna ut din ålder i år, månader och dagar.",type:"age"},
{id:"t02",name:"BMI-räknare",icon:"⚖️",desc:"Räkna ut BMI från längd och vikt.",type:"bmi"},
{id:"t03",name:"Dricksräknare",icon:"💸",desc:"Räkna dricks och dela notan.",type:"tip"},
{id:"t04",name:"Lånekalkylator",icon:"🏦",desc:"Beräkna ungefärlig månadskostnad för lån.",type:"loan"},
{id:"t05",name:"Sparkalkylator",icon:"🐷",desc:"Räkna på månadssparande och ränta.",type:"savings"},
{id:"t06",name:"Momsräknare",icon:"🧾",desc:"Räkna ut moms inklusive eller exklusive.",type:"vat"},
{id:"t07",name:"Datumskillnad",icon:"📅",desc:"Räkna dagar mellan två datum.",type:"dates"},
{id:"t08",name:"Nedräkning till datum",icon:"⏳",desc:"Se hur många dagar som återstår.",type:"countdown"},
{id:"t09",name:"QR-kodsgenerator",icon:"▦",desc:"Skapa en QR-kod från text eller länk.",type:"qr"},
{id:"t10",name:"Färgväljare",icon:"🎨",desc:"Välj en färg och kopiera HEX-koden.",type:"color"},
{id:"t11",name:"Gradientbyggare",icon:"🌈",desc:"Skapa CSS-gradienter.",type:"gradient"},
{id:"t12",name:"Textomvandlare",icon:"🔠",desc:"Byt mellan versaler, gemener och titelstil.",type:"case"},
{id:"t13",name:"Base64-omvandlare",icon:"🔡",desc:"Koda och avkoda Base64-text.",type:"base64"},
{id:"t14",name:"URL-kodare",icon:"🔗",desc:"Koda och avkoda text för URL:er.",type:"url"},
{id:"t15",name:"JSON-formaterare",icon:"{ }",desc:"Formatera och kontrollera JSON.",type:"json"},
{id:"t16",name:"Lorem Ipsum",icon:"📄",desc:"Skapa platshållartext i valfri längd.",type:"lorem"},
{id:"t17",name:"Markdown-förhandsvisning",icon:"✍️",desc:"Skriv Markdown och se en enkel förhandsvisning.",type:"markdown"},
{id:"t18",name:"Bildstorlekskoll",icon:"🖼️",desc:"Läs bilddimensioner och filstorlek lokalt.",type:"image"},
{id:"t19",name:"Slumptalsgenerator",icon:"🎲",desc:"Generera slumpmässiga tal i ett intervall.",type:"random"},
{id:"t20",name:"Pomodoro-fokus",icon:"🍅",desc:"Arbeta i fokuserade intervaller.",type:"pomodoro"}
];
(()=>{const root=document.getElementById("extra-catalog");if(!root)return;
const make=(item,kind)=>{const a=document.createElement("a");a.className="tool-card";a.dataset.category=kind;a.href=kind==="game"?"/games/play.html?game="+item.id:"/tools/use.html?tool="+item.id;const icon=document.createElement("span");icon.className="card-icon violet";icon.textContent=item.icon;const h=document.createElement("h3");h.textContent=item.name;const p=document.createElement("p");p.textContent=item.desc||(kind==="game"?"Ett minispel att testa.":"Ett smart verktyg för vardagen.");const arrow=document.createElement("span");arrow.className="card-arrow";arrow.textContent="↗";a.append(icon,h,p,arrow);return a};
const heading=(t,kicker,count)=>{const d=document.createElement("div");d.className="section-heading";const inner=document.createElement("div"),k=document.createElement("span"),h=document.createElement("h2"),c=document.createElement("span");k.className="section-kicker";k.textContent=kicker;h.textContent=t;c.className="section-count";c.textContent=count;inner.append(k,h);d.append(inner,c);return d};
const tg=document.createElement("div");tg.className="card-grid";EXTRA_TOOLS.forEach(x=>tg.append(make(x,"tool")));
const gg=document.createElement("div");gg.className="card-grid";EXTRA_GAMES.forEach(x=>gg.append(make(x,"game")));
root.append(heading("🧰 20 nya verktyg","FLER SMARTA HJÄLPMEDEL","20 nya"),tg,heading("🎮 15 riktiga minispel","SPELA PÅ RIKTIGT","15 spel"),gg);
})();