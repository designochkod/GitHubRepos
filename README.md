# GitHubRepos
Scriptet hämtar en GitHub-användares publika repositories och visar dem som kort i ett flexibelt grid. Gridet använder hela bredden av elementet där det placeras, och korten radbryts automatiskt när utrymmet inte räcker till.

![GUI, bild 1](githubrepo1.png)
![GUI, bild 2](githubrepo2.png)

## Funktioner
- Hämtar publika repositories från GitHub.
- Sorterar resultatet efter senast uppdaterade repositories.
- Visar repository-namn, beskrivning, programmeringsspråk, antal stjärnor och antal forks.
- Kort med beskrivningar längre än 20 ord visar de första 20 orden och låter besökaren öppna resten med `<details>`.
- Använder ett plus när beskrivningen är hopfälld och ett minus när den är utfälld.
- Anpassar kortens placering efter tillgänglig bredd.
- Bygger sidans element med DOM-metoder och `textContent`, i stället för att infoga API-data som HTML.
- Visar meddelanden vid laddning, tomt resultat eller fel.

## Installation
Kopiera scriptet nedan och klistra in det på sidan där repositories ska visas. Byt ut värdet i `GITHUB_USERNAME` mot GitHub-användarens namn. Låt `<div id="gh-repos"></div>` stå där listan ska visas.

Scriptet kan placeras efter elementet, exempelvis strax före sidans avslutande `</body>`-tagg.

## Anpassa användarnamnet
Längst upp i scriptet finns denna rad:

```js
const GITHUB_USERNAME = "GITHUB_USERNAME";
```

Byt ut `GITHUB_USERNAME` mot användarnamnet. Behåll citattecknen:

```js
const GITHUB_USERNAME = "mitt-github-namn";
```

Du behöver inte ändra API-adressen eller andra delar av scriptet.

## Så fungerar hämtningen
Scriptet gör ett anrop till GitHubs publika användar-API och begär upp till 100 repositories. Resultaten sorteras efter när de senast uppdaterades. Anropet kräver ingen API-nyckel eftersom det bara hämtar publika repositories.

Om användarnamnet inte finns visas ett felmeddelande. Om kontot inte har några publika repositories visas ett meddelande om att inga hittades. Anropet avbryts också om det tar längre än 10 sekunder.

API:et returnerar som mest 100 repositories med den här konfigurationen. Konton med fler än 100 publika repositories får därför inte hela listan i den här versionen.

## Beskrivningar och `<details>`
Scriptet räknar orden i varje repository-beskrivning:

- Saknas beskrivningen visas texten ”Ingen beskrivning.”
- Har beskrivningen högst 20 ord visas hela texten direkt.
- Är beskrivningen längre än 20 ord visas de första 20 orden. Resterande ord placeras i en utfällbar `<details>`-del.

Besökaren kan klicka på ”Visa resten” för att öppna texten. Plus- och minustecknet ändras automatiskt beroende på om delen är stängd eller öppen.

## Anpassa utseendet
CSS-stilarna ligger i scriptet och riktar sig mot `#gh-repos`. Det gör att de inte avsiktligt påverkar övriga kort och länkar på sidan.

Några värden du kan ändra:
- `gap: 1rem` styr avståndet mellan korten.
- `flex: 1 1 260px` styr kortens ungefärliga grundbredd. Öka `260px` för bredare kort eller minska värdet för smalare kort.
- `padding: 1rem` styr utrymmet inuti varje kort.
- `border`, `border-radius` och `background` styr kortens kant, rundning och bakgrund.
- Färgerna för länkar och text anges i respektive CSS-regel.

Flexbox låter korten radbrytas när den tillgängliga bredden inte räcker till. Behållarelementet och gridet använder `width: 100%`, så de fyller bredden som finns tillgänglig i sin omslutande layout.

## Tillgänglighet och säkerhet
Repository-namn och beskrivningar sätts in som text med `textContent`, inte som HTML. Det innebär att innehållet från API:et inte tolkas som markup. Länkar som öppnas i en ny flik använder `rel="noopener noreferrer"`.

Laddnings- och felmeddelanden får `role="status"`, så hjälpmedel kan uppmärksamma användaren när innehållet ändras. `<details>` och `<summary>` är inbyggda HTML-element som kan öppnas och stängas utan extra JavaScript.

## Felsökning
- Kontrollera att `GITHUB_USERNAME` innehåller ett giltigt användarnamn utan `@`.
- Kontrollera att `<div id="gh-repos"></div>` finns på sidan.
- Om listan inte laddas kan du öppna webbläsarens utvecklarverktyg och kontrollera konsolen och fliken Network.
- Om webbplatsen har en Content Security Policy (CSP) kan den blockera inline-script, inline-stilar eller anrop till GitHub. CSP-reglerna behöver då tillåta de resurser som sidan använder.
- Om kontot har fler än 100 publika repositories hämtar den här versionen bara upp till 100.
