# Task Tracker – Del 2: Variabler, operatorer och villkor

## Introduktion

Under den här övningen ska du fortsätta utveckla Task Tracker-projektet som du skapade under gårdagen.

Målet är att kunna representera en uppgift, bearbeta informationen och använda villkor för att styra programmets beteende.

Applikationen körs fortfarande i terminalen. Vi kommer senare under kursen att skapa ett grafiskt gränssnitt i webbläsaren.

## Lärandemål

Efter övningen ska du ha tränat på:

- Variabler med `let` och `const`.
- Datatyper och type annotations.
- Type inference.
- Aritmetiska operatorer.
- Tilldelningsoperatorer.
- Jämförelseoperatorer.
- Logiska operatorer.
- `if`, `else if` och `else`.
- `switch`.
- Ternary operator.
- Template literals.
- Block scope.

## 1. Starta projektet

Öppna ditt befintliga Task Tracker-projekt i Visual Studio Code.

Starta TypeScript-kompilatorn i watch mode:

```bash
npm run watch
```

Öppna ytterligare en terminal där du kan köra programmet:

```bash
npm start
```

Du kommer under hela övningen att arbeta i filen `src/main.ts`.

## 2. Representera en uppgift

Skapa variabler för att representera följande information:

| Variabel | Datatyp | Exempelvärde |
| --- | --- | --- |
| `appName` | string | Task Tracker |
| `appVersion` | string | 1.0.0 |
| `taskTitle` | string | Learn TypeScript |
| `taskDescription` | string | Practice TypeScript fundamentals |
| `priority` | number | 3 |
| `estimatedMinutes` | number | 60 |
| `spentMinutes` | number | 20 |
| `isCompleted` | boolean | false |

Fundera på:

- Vilka variabler bör deklareras med `const`?
- Vilka variabler bör deklareras med `let`?
- När behöver du använda type annotations?
- När kan du förlita dig på type inference?

Du får gärna använda egna exempelvärden.

## 3. Beräkna tidsåtgång

Skapa variabler som innehåller resultatet av följande beräkningar:

- Återstående tid för uppgiften.
- Hur stor procentandel av den uppskattade tiden som har förbrukats.

Om en uppgift exempelvis beräknas ta 60 minuter och du har lagt ner 30 minuter ska resultatet bli:

```text
Remaining time: 30 minutes
Time used: 50%
```

Resultaten ska beräknas utifrån variablernas värden och får inte hårdkodas.

## 4. Hantera uppgiftens prioritet

Uppgiftens prioritet representeras av ett numeriskt värde.

| Värde | Prioritet |
| --- | --- |
| 1 | Low |
| 2 | Medium |
| 3 | High |
| Övriga värden | Unknown |

Använd en `switch`-sats för att bestämma vilken text som ska representera uppgiftens prioritet.

Spara resultatet i en variabel som heter `priorityLabel`.

Testa programmet med olika prioritetsvärden och kontrollera att rätt text används.

## 5. Hantera uppgiftens status

Använd variabeln `isCompleted` för att bestämma uppgiftens status.

| Värde | Status |
| --- | --- |
| `true` | Completed |
| `false` | Not completed |

Använd en ternary operator för att välja rätt statustext och spara resultatet i en variabel.

## 6. Hantera saknad information

En uppgift bör alltid ha en titel, men en beskrivning ska vara frivillig.

Om uppgiftens titel är en tom sträng ska följande text användas:

```text
Untitled task
```

Om uppgiftens beskrivning är en tom sträng ska följande text användas:

```text
No description provided
```

Använd den logiska OR-operatorn (`||`) för att skapa dessa standardvärden.

Testa både tomma strängar och strängar som innehåller text.

## 7. Hantera återstående tid

Om den nedlagda tiden är större än den uppskattade tiden kommer den återstående tiden att bli negativ.

Det vill vi undvika.

Använd en villkorssats för att säkerställa att den återstående tiden aldrig visas som ett negativt värde.

Exempel:

| Uppskattad tid | Nedlagd tid | Återstående tid |
| --- | --- | --- |
| 60 | 20 | 40 |
| 60 | 60 | 0 |
| 60 | 75 | 0 |

Beräkna även hur många minuter den uppskattade tiden har överskridits med.

Om den uppskattade tiden är 60 minuter och den nedlagda tiden är 75 minuter ska överskridandet vara 15 minuter.

Om tiden inte har överskridits ska överskridandet vara 0 minuter.

## 8. Presentera uppgiften

Använd template literals för att presentera informationen i terminalen.

Försök att skapa en tydlig och lättläst presentation.

Exempel:

```text
================================
Task Tracker – Version 1.0.0
================================

Title: Learn TypeScript
Description: Practice TypeScript fundamentals

Priority: High
Status: Not completed

--------------------------------
Time information
--------------------------------

Estimated time: 60 minutes
Spent time: 20 minutes
Remaining time: 40 minutes
Exceeded time: 0 minutes
Time used: 33.33333333333333%

================================
```

Du får själv bestämma hur presentationen ska se ut.

Alla värden ska hämtas från dina variabler och beräkningar.

## 9. Skapa varningsmeddelanden

Använd villkorssatser och logiska operatorer för att visa relevanta meddelanden efter informationen om uppgiften.

### Hög prioritet

Om uppgiften har hög prioritet och inte är slutförd ska följande meddelande visas:

```text
Warning: This task has high priority!
```

### Överskriden tid

Om den nedlagda tiden är större än den uppskattade tiden ska följande meddelande visas:

```text
Warning: Estimated time exceeded!
```

### Ingen tid kvar

Om den nedlagda tiden är exakt lika stor som den uppskattade tiden och uppgiften inte är slutförd ska följande meddelande visas:

```text
Warning: No estimated time remaining!
```

### Slutförd uppgift

Om uppgiften är slutförd ska följande meddelande visas:

```text
Great job! This task is completed.
```

Fundera på vilka villkor som bör ligga i separata `if`-satser och vilka som kan kombineras med `else if`.

Flera meddelanden ska kunna visas samtidigt när det är relevant.

## 10. Testa programmet

Ändra variablernas värden och kör programmet flera gånger.

Testa minst följande scenarier:

| Scenario | Prioritet | Uppskattad tid | Nedlagd tid | Slutförd |
| --- | --- | --- | --- | --- |
| Vanlig uppgift | 2 | 60 | 20 | false |
| Brådskande uppgift | 3 | 60 | 20 | false |
| Överskriden tid | 2 | 60 | 75 | false |
| Ingen tid kvar | 1 | 60 | 60 | false |
| Slutförd uppgift | 3 | 60 | 45 | true |
| Ogiltig prioritet | 5 | 60 | 20 | false |
| Flera varningar | 3 | 60 | 75 | false |

Kontrollera även vad som händer om:

- Uppgiftens titel är en tom sträng.
- Uppgiftens beskrivning är en tom sträng.
- Ingen tid har lagts ner på uppgiften.

Kontrollera att rätt information och rätt meddelanden visas i varje scenario.

---

## Extrauppgifter (frivilliga)

När du är klar med grunduppgifterna kan du fortsätta med följande utmaningar.

### Extra 1 – Mer detaljerad status

Utöka uppgiftens status så att den kan representeras på tre olika sätt:

| Villkor | Status |
| --- | --- |
| Uppgiften är slutförd | Completed |
| Uppgiften är inte slutförd och nedlagd tid är större än 0 | In progress |
| Uppgiften är inte slutförd och nedlagd tid är 0 | Not started |

Använd `if`, `else if` och `else`.

### Extra 2 – Validera tidsvärden

Kontrollera att:

- Den uppskattade tiden är större än 0.
- Den nedlagda tiden inte är negativ.

Om något av värdena är ogiltigt ska ett felmeddelande visas.

Programmet ska inte utföra eller presentera tidsberäkningar baserade på ogiltiga värden.

### Extra 3 – Beräkna en ny tidsuppskattning

Skapa en variabel som representerar ytterligare uppskattad tid för att slutföra uppgiften.

Beräkna sedan:

- Den nya totala uppskattade tidsåtgången, baserat på nedlagd tid och ytterligare uppskattad tid.
- Skillnaden mellan den ursprungliga och den nya tidsuppskattningen.
- Om uppgiften förväntas ta längre eller kortare tid än planerat.

Presentera resultatet i terminalen.

### Extra 4 – Typkonvertering

Föreställ dig att tidsvärdena kommer från ett formulär där användaren har skrivit in information.

```ts
const estimatedInput = "60";
const spentInput = "25";
```

Konvertera strängarna till numeriska värden innan du utför beräkningarna.

Använd `Number.isNaN()` för att kontrollera om typkonverteringen lyckades.

Testa även med ogiltiga värden, exempelvis `"hello"` och `"25 minutes"`.

---

## Kodkvalitet

Tänk på följande när du arbetar:

- Använd beskrivande variabelnamn på engelska.
- Använd camelCase för variabelnamn.
- Använd `const` som standard och `let` när värdet behöver ändras.
- Använd `===` och `!==` istället för `==` och `!=`.
- Undvik onödig kod och upprepningar.
- Använd kommentarer där de hjälper till att förklara koden.
- Använd konsekvent indentering och formatering.
- Kontrollera att TypeScript inte rapporterar några fel.

Använd endast de programmeringskoncept som vi hittills har gått igenom under kursen.

Du behöver inte använda arrayer, loopar, funktioner, objekt eller externa bibliotek i den här övningen.

## Checklista

Innan du avslutar övningen ska du kontrollera följande:

- [ ] Jag kan kompilera och köra programmet.
- [ ] Jag har skapat variabler för att representera en uppgift.
- [ ] Jag beräknar återstående tid och förbrukad tid i procent.
- [ ] Jag hanterar olika prioritetsnivåer med `switch`.
- [ ] Jag använder en ternary operator för uppgiftens status.
- [ ] Jag hanterar tomma titlar och beskrivningar.
- [ ] Jag förhindrar att negativ återstående tid visas.
- [ ] Jag beräknar hur mycket den uppskattade tiden har överskridits.
- [ ] Jag använder template literals för att presentera informationen.
- [ ] Jag visar relevanta varningsmeddelanden.
- [ ] Jag har testat programmet med olika värden.
- [ ] Min kod innehåller inga TypeScript-fel.
- [ ] Jag har sparat mina ändringar med Git och pushat dem till GitHub.

## Avsluta övningen

Kontrollera att projektet inte innehåller några TypeScript-fel:

```bash
npm run typecheck
```

Kompilera och kör programmet:

```bash
npm run build
npm start
```

Skapa en commit med ett beskrivande commit-meddelande och pusha dina ändringar till ditt befintliga GitHub-repository.

Exempel på commit-meddelande:

```text
feat: add task information and conditional logic
```

Vi kommer att fortsätta utveckla samma projekt under nästa lektion.