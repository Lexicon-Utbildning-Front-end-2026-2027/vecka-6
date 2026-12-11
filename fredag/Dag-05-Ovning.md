# Task Tracker – Del 5: Objekt och CRUD

## Introduktion

Under veckan har vi steg för steg utvecklat vår Task Tracker samtidigt som vi har lärt oss grunderna i TypeScript.

Under dagens föreläsning ersatte vi vår array av strängar med en array av Task-objekt. Vi introducerade även CRUD:

- **Create** – Skapa uppgifter.
- **Read** – Läsa uppgifter.
- **Update** – Uppdatera uppgifter.
- **Delete** – Ta bort uppgifter.

I dagens övning ska du vidareutveckla applikationen och anpassa funktionaliteten från tidigare dagar till vår nya datamodell.

När övningen är klar ska du ha en fungerande applikationslogik som vi nästa vecka kan koppla till ett användargränssnitt i webbläsaren.

## Lärandemål

Efter övningen ska du kunna:

- Skapa och använda egna objekttyper.
- Arbeta med arrayer av objekt.
- Använda obligatoriska och valfria egenskaper.
- Implementera CRUD-operationer.
- Använda arraymetoder tillsammans med objekt.
- Generera unika identifierare.
- Hantera grundläggande datum.
- Validera information.
- Kopiera objekt och arrayer.
- Skapa återanvändbara funktioner.

---

## 1. Starta projektet

Fortsätt arbeta i ditt befintliga Task Tracker-projekt.

Starta TypeScript i watch mode:

```bash
npm run watch
```

Använd en separat terminal för att köra applikationen:

```bash
npm start
```

Utgå från koden som vi skrev under dagens föreläsning.

All kod ska fortfarande ligga i `src/main.ts`.

---

## 2. Datamodell

Kontrollera att din applikation använder följande typ:

```ts
type Task = {
    id: string;
    title: string;
    description?: string;
    priority: number;
    isCompleted: boolean;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
};
```

Din array ska vara typad enligt följande:

```ts
const tasks: Task[] = [];
```

Vi ska inte längre använda en array av strängar för att representera uppgifter.

### Prioriteter

Vi använder samma prioritetsnivåer som tidigare under veckan:

| Värde | Prioritet |
|-------|-----------|
| 1 | Low |
| 2 | Medium |
| 3 | High |

---

## 3. Förbättra addTask()

Under föreläsningen skapade vi funktionen `addTask()`.

Utveckla funktionen så att den även kan ta emot en valfri beskrivning.

Funktionen ska ha följande parametrar och returtyp:

```ts
function addTask(
    title: string,
    priority: number,
    estimatedMinutes: number,
    description?: string
): Task | undefined
```

### Krav

Funktionen ska:

- Ta bort inledande och avslutande blanksteg från titeln.
- Kontrollera att titeln inte är tom.
- Kontrollera att prioriteten är 1, 2 eller 3.
- Kontrollera att uppskattad tidsåtgång är ett ändligt nummer större än 0.
- Generera ett unikt ID med `crypto.randomUUID()`.
- Generera ett skapelsedatum med `new Date().toISOString()`.
- Sätta `spentMinutes` till `0`.
- Sätta `isCompleted` till `false`.
- Lägga till uppgiften i arrayen.
- Returnera det skapade objektet.

Om informationen är ogiltig ska funktionen skriva ut ett lämpligt felmeddelande och returnera `undefined`.

Ingen uppgift ska läggas till om valideringen misslyckas.

Till skillnad från tidigare dagar tillåter vi nu flera uppgifter med samma titel, eftersom varje uppgift har ett unikt ID.

### Testa funktionen

```ts
addTask("Learn TypeScript", 3, 60, "Practice TypeScript fundamentals");
addTask("Practice CSS", 2, 45);
addTask("Learn Git", 1, 30);

addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);
```

Endast de tre första uppgifterna ska läggas till.

**Observera:** Eftersom funktionen nu kan returnera `undefined` måste du kontrollera resultatet innan du använder den skapade uppgiftens egenskaper.

Exempel:

```ts
const task = addTask("Learn React", 3, 60);

if (task) {
    console.log(task.id);
}
```

---

## 4. Läsa uppgifter

Kontrollera att funktionerna från föreläsningen fungerar.

### getTasks()

```ts
function getTasks(): Task[]
```

Funktionen ska returnera en array med samtliga uppgifter.

### getTaskById()

```ts
function getTaskById(id: string): Task | undefined
```

Funktionen ska:

- Söka efter en uppgift med hjälp av dess ID.
- Använda arraymetoden `find()`.
- Returnera uppgiften om den hittas.
- Returnera `undefined` om uppgiften inte finns.

Testa både med ett giltigt ID och ett ID som inte finns.

---

## 5. Uppdatera en uppgift

Skapa en ny funktion som heter `updateTask()`.

```ts
function updateTask(
    id: string,
    title: string,
    priority: number,
    estimatedMinutes: number,
    description?: string
): void
```

Funktionen ska:

1. Hitta uppgiften med hjälp av `getTaskById()`.
2. Kontrollera att uppgiften finns.
3. Validera den nya informationen på samma sätt som i `addTask()`.
4. Uppdatera uppgiftens egenskaper.
5. Skriva ut ett meddelande om att uppgiften har uppdaterats.

Följande egenskaper ska kunna uppdateras:

- `title`
- `description`
- `priority`
- `estimatedMinutes`

Om ingen beskrivning skickas med ska den uppdaterade uppgiften sakna beskrivning.

Följande egenskaper ska inte förändras:

- `id`
- `createdAt`
- `isCompleted`
- `spentMinutes`

Om uppgiften inte finns eller informationen är ogiltig ska funktionen skriva ut ett felmeddelande och avslutas utan att förändra uppgiften.

### Tips

Återanvänd funktionen `getTaskById()` och använd early return för att avsluta funktionen om något är fel.

---

## 6. Hantera uppgifternas status

Vi skapade funktionen `completeTask()` under föreläsningen.

```ts
function completeTask(id: string): void
```

Kontrollera att funktionen:

- Hittar rätt uppgift.
- Kontrollerar att uppgiften finns.
- Sätter `isCompleted` till `true`.

Skapa även en funktion som heter `reopenTask()`.

```ts
function reopenTask(id: string): void
```

Den ska fungera på samma sätt, men istället sätta `isCompleted` till `false`.

Testa att markera en uppgift som slutförd och därefter öppna den igen.

---

## 7. Registrera nedlagd tid

Skapa en funktion som heter `addSpentTime()`.

```ts
function addSpentTime(id: string, minutes: number): void
```

Funktionen ska:

- Hitta uppgiften med hjälp av dess ID.
- Kontrollera att uppgiften finns.
- Kontrollera att antalet minuter är ett ändligt nummer större än 0.
- Öka uppgiftens `spentMinutes` med antalet minuter.
- Skriva ut ett lämpligt meddelande.

Det ska vara möjligt att registrera mer tid än den uppskattade tidsåtgången.

### Exempel

Om en uppgift har:

```text
Estimated time: 60 minutes
Spent time: 20 minutes
```

Och vi registrerar ytterligare 15 minuter ska resultatet bli:

```text
Estimated time: 60 minutes
Spent time: 35 minutes
```

---

## 8. Ta bort uppgifter

Kontrollera att funktionen `removeTask()` från föreläsningen fungerar.

```ts
function removeTask(id: string): void
```

Funktionen ska:

- Hitta uppgiftens index med `findIndex()`.
- Kontrollera att uppgiften finns.
- Ta bort uppgiften med `splice()`.
- Skriva ut ett lämpligt meddelande.

Testa även att försöka ta bort en uppgift som inte finns.

---

## 9. Sökning

Anpassa gårdagens funktion `searchTasks()` till vår nya datamodell.

```ts
function searchTasks(query: string): Task[]
```

Funktionen ska:

- Söka bland uppgifternas titlar.
- Vara skiftlägesokänslig (case-insensitive).
- Returnera en array med matchande Task-objekt.
- Returnera en tom array om inga uppgifter matchar.
- Inte förändra den ursprungliga arrayen.

Använd `filter()`, `includes()` och `toLowerCase()`.

### Exempel

```ts
console.log(searchTasks("learn"));
console.log(searchTasks("LEARN"));
console.log(searchTasks("typescript"));
console.log(searchTasks("something else"));
```

---

## 10. Filtrering

Skapa följande funktioner.

### getCompletedTasks()

```ts
function getCompletedTasks(): Task[]
```

Funktionen ska returnera samtliga slutförda uppgifter.

### getPendingTasks()

```ts
function getPendingTasks(): Task[]
```

Funktionen ska returnera samtliga uppgifter som ännu inte är slutförda.

Använd arraymetoden `filter()`.

Ingen av funktionerna ska förändra den ursprungliga arrayen.

---

## 11. Sortering

Anpassa gårdagens funktion `getSortedTasks()`.

```ts
function getSortedTasks(): Task[]
```

Funktionen ska:

- Returnera uppgifterna sorterade alfabetiskt efter titel.
- Inte förändra den ursprungliga arrayens ordning.

Använd `toSorted()` tillsammans med en jämförelsefunktion.

### Tips

Du kan jämföra två strängar med `localeCompare()`.

```ts
const result = "Apple".localeCompare("Banana");
```

Om din Node.js-version inte stödjer `toSorted()` kan du istället skapa en kopia av arrayen med spread och därefter använda `sort()`.

---

## 12. Prioritet och status

Återanvänd delar av funktionaliteten från tisdagens övning.

### getPriorityLabel()

Skapa en funktion som omvandlar en numerisk prioritet till en läsbar sträng.

```ts
function getPriorityLabel(priority: number): string
```

| Prioritet | Returvärde |
|-----------|------------|
| 1 | Low |
| 2 | Medium |
| 3 | High |
| Övriga | Unknown |

Använd en `switch`-sats.

### getStatusLabel()

Skapa en funktion som returnerar uppgiftens status.

```ts
function getStatusLabel(isCompleted: boolean): string
```

Funktionen ska returnera:

- `Completed` om uppgiften är slutförd.
- `Not completed` om uppgiften inte är slutförd.

Använd en ternary operator.

---

## 13. Presentera uppgifter

Anpassa gårdagens funktion `displayTasks()` till vår nya datamodell.

```ts
function displayTasks(taskList: Task[] = tasks): void
```

Funktionen ska kunna presentera:

- Samtliga uppgifter.
- Sökresultat.
- Filtrerade uppgifter.
- Sorterade uppgifter.

Använd `forEach()` för att iterera över uppgifterna.

För varje uppgift ska följande information visas:

- Titel.
- Beskrivning.
- Prioritet.
- Status.
- Uppskattad tidsåtgång.
- Nedlagd tid.
- Återstående tid.
- Överskriden tid, om det finns någon.
- Skapelsedatum.

Använd funktionerna `getPriorityLabel()` och `getStatusLabel()`.

Om beskrivning saknas ska följande visas:

```text
No description provided
```

Återstående tid får aldrig visas som ett negativt värde.

Om den nedlagda tiden överstiger den uppskattade tiden ska överskriden tid visas separat.

Använd `new Date()` och `toLocaleDateString("sv-SE")` för att formatera skapelsedatumet.

### Exempel på presentation

```text
================================
          TASK TRACKER
================================

1. Learn TypeScript
--------------------------------
Description: Practice TypeScript fundamentals
Priority: High
Status: Completed
Estimated time: 60 minutes
Spent time: 70 minutes
Remaining time: 0 minutes
Exceeded time: 10 minutes
Created: 2026-12-11

2. Practice CSS
--------------------------------
Description: No description provided
Priority: Medium
Status: Not completed
Estimated time: 45 minutes
Spent time: 20 minutes
Remaining time: 25 minutes
Created: 2026-12-11

================================
Total tasks: 2
================================
```

Om listan är tom ska följande visas:

```text
No tasks available.
```

---

## 14. Statistik

Anpassa gårdagens funktion `getTaskCount()`.

```ts
function getTaskCount(taskList: Task[] = tasks): number
```

Skapa därefter en funktion som heter `displayStatistics()`.

```ts
function displayStatistics(): void
```

Funktionen ska presentera:

- Totalt antal uppgifter.
- Antal slutförda uppgifter.
- Antal ej slutförda uppgifter.
- Andel slutförda uppgifter i procent.

Återanvänd funktionerna som du redan har skapat.

### Exempel

```text
================================
          STATISTICS
================================

Total tasks: 5
Completed: 2
Pending: 3
Completion rate: 40%

================================
```

Tänk på att hantera situationen då det inte finns några uppgifter, så att du inte dividerar med noll.

---

## 15. Skapa en säker kopia av uppgifterna

Igår skapade vi en backup av vår array med hjälp av spread.

Eftersom vår array nu innehåller objekt räcker det inte längre att enbart kopiera själva arrayen.

Anpassa funktionen `getBackup()`.

```ts
function getBackup(): Task[]
```

Använd `structuredClone()` eller en kombination av `map()` och object spread för att skapa en oberoende kopia av vår nuvarande datamodell.

### Testa

```ts
const backupTasks = getBackup();

const backupTask = backupTasks[0];

if (backupTask) {
    backupTask.title = "Modified backup task";
}

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);
```

Kontrollera att förändringen i kopian inte påverkar originalet.

---

## 16. Testa applikationen

Under sektionen `Application` ska du testa samtliga funktioner.

Skapa minst fem uppgifter med olika:

- Titlar.
- Beskrivningar.
- Prioriteter.
- Uppskattade tidsåtgångar.

Testa därefter att:

1. Visa alla uppgifter.
2. Hitta en uppgift med hjälp av dess ID.
3. Uppdatera en uppgift.
4. Markera en uppgift som slutförd.
5. Öppna en slutförd uppgift igen.
6. Registrera nedlagd tid.
7. Registrera mer tid än den uppskattade tidsåtgången.
8. Ta bort en uppgift.
9. Söka efter uppgifter.
10. Visa slutförda uppgifter.
11. Visa ej slutförda uppgifter.
12. Visa uppgifter sorterade efter titel.
13. Visa statistik.
14. Skapa och förändra en backup.

### Testa även felaktig information

Kontrollera att applikationen hanterar:

- Tomma titlar.
- Titlar som endast innehåller blanksteg.
- Ogiltiga prioriteter.
- Negativ uppskattad tidsåtgång.
- Negativ nedlagd tid.
- ID:n som inte finns.
- Sökningar utan resultat.
- Tomma uppgiftslistor.

Applikationen ska kunna hantera dessa situationer utan att krascha.

---

## 17. Kodstruktur

Organisera din kod i följande sektioner:

```ts
// ========================================
// Types
// ========================================

// ========================================
// Data
// ========================================

// ========================================
// Functions
// ========================================

// ========================================
// Application
// ========================================
```

Placera typdefinitioner under `Types`, arrayen under `Data`, samtliga funktioner under `Functions` och dina funktionsanrop under `Application`.

### Tänk på

- Använd engelska namn på variabler, typer och funktioner.
- Använd camelCase för variabler och funktioner.
- Använd PascalCase för egna typer.
- Använd tydliga och beskrivande namn.
- Använd `const` när det är möjligt.
- Ange parametrarnas datatyper och funktionernas returtyper.
- Använd early return när det är lämpligt.
- Återanvänd befintliga funktioner.
- Undvik duplicerad kod.
- Undvik `any`.
- Skriv kommentarer där de tillför något.

Du behöver inte skapa ett interaktivt terminalgränssnitt.

---

## Extra utmaningar (frivilliga)

Om du blir klar med samtliga obligatoriska delar kan du fortsätta med följande funktionalitet.

### 1. Filtrera efter prioritet

Skapa en funktion som returnerar uppgifter med en viss prioritet.

```ts
function getTasksByPriority(priority: number): Task[]
```

### 2. Sortera efter prioritet

Skapa en funktion som returnerar uppgifterna sorterade från högsta till lägsta prioritet.

Originalarrayen ska inte förändras.

### 3. Beräkna total tidsåtgång

Skapa funktioner som beräknar den totala uppskattade och nedlagda tiden för samtliga uppgifter.

```ts
function getTotalEstimatedMinutes(): number

function getTotalSpentMinutes(): number
```

Använd `reduce()`.

### 4. Sök även i beskrivningar

Utveckla `searchTasks()` så att den söker både bland titlar och beskrivningar.

Tänk på att beskrivningen är en valfri egenskap.

### 5. Återanvänd valideringen

Skapa en separat valideringsfunktion som kan användas av både `addTask()` och `updateTask()`.

Försök undvika att skriva samma valideringslogik på flera ställen.

### 6. Ta bort samtliga slutförda uppgifter

Skapa en funktion som heter:

```ts
function removeCompletedTasks(): void
```

Funktionen ska ta bort samtliga slutförda uppgifter men behålla de uppgifter som ännu inte är slutförda.

---

## 18. Kontrollera och lämna in

Kompilera projektet:

```bash
npm run build
```

Kör applikationen:

```bash
npm start
```

När allt fungerar ska du skapa en commit och pusha dina förändringar till GitHub.

Exempel på commit-meddelande:

```bash
git add .
git commit -m "feat: implement task objects and CRUD operations"
git push
```

---

## Checklista

Innan du avslutar dagens övning, kontrollera att följande fungerar:

- [ ] Applikationen använder typen `Task`.
- [ ] Uppgifter lagras i en typad array av objekt.
- [ ] Uppgifter kan skapas.
- [ ] Varje uppgift får ett unikt ID.
- [ ] Varje uppgift får ett skapelsedatum.
- [ ] Uppgifter kan hittas via ID.
- [ ] Uppgifter kan uppdateras.
- [ ] Uppgifter kan tas bort.
- [ ] Uppgifter kan markeras som slutförda.
- [ ] Slutförda uppgifter kan öppnas igen.
- [ ] Nedlagd tid kan registreras.
- [ ] Uppgifter kan sökas fram.
- [ ] Uppgifter kan filtreras.
- [ ] Uppgifter kan sorteras.
- [ ] Uppgifterna presenteras på ett läsbart sätt.
- [ ] Statistik visas.
- [ ] En oberoende backup kan skapas.
- [ ] Ogiltig information hanteras.
- [ ] Koden är strukturerad och läsbar.
- [ ] Projektet kompilerar utan TypeScript-fel.
- [ ] Förändringarna är pushade till GitHub.

---

## Resultat efter vecka 50

Du har nu byggt en fungerande applikationslogik för en Task Tracker med hjälp av TypeScript.

Under veckan har du arbetat med:

- Variabler och datatyper.
- Operatorer.
- Villkor.
- Arrayer.
- Loopar.
- Funktioner.
- Callbacks.
- Arraymetoder.
- Objekt.
- Egna typer.
- Optional properties.
- Destructuring.
- Spread.
- Referenser och kopiering.
- Datum och unika identifierare.
- CRUD-operationer.
- Grundläggande validering.

Nästa vecka kommer vi att fördjupa oss i TypeScripts typsystem och därefter börja bygga ett användargränssnitt med HTML, CSS och DOM.

Den applikationslogik som du har byggt under veckan kommer att ligga till grund för vår webbaserade Task Tracker.