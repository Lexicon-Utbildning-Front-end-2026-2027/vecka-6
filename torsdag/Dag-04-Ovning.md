# Task Tracker – Del 4: Funktioner och arraymetoder

## Syfte

I den här övningen ska du vidareutveckla din Task Tracker genom att skapa fler återanvändbara funktioner och använda callback-baserade arraymetoder.

Du kommer att träna på:

- Funktionsdeklarationer
- Parametrar och argument
- Returvärden och returtyper
- Arrow functions
- Callback-funktioner
- Arraymetoder
- Early return
- Återanvändning av kod
- Strukturering av program

## 1. Starta projektet

Öppna ditt befintliga Task Tracker-projekt i VS Code.

Starta TypeScript i watch mode:

```bash
npm run watch
```

Använd en separat terminal för att köra programmet:

```bash
npm start
```

Fortsätt arbeta i `src/main.ts` och utgå från koden vi skapade under dagens föreläsning.

Du ska redan ha följande funktioner:

- `addTask()`
- `removeTask()`
- `taskExists()`
- `displayTasks()`

Vi ska fortsätta använda en array av strängar för att representera våra uppgifter.

## 2. Förbättra addTask()

Vidareutveckla funktionen `addTask()` så att den även förhindrar att tomma uppgifter läggs till.

Funktionen ska:

- Förhindra att tomma titlar läggs till.
- Förhindra att titlar som endast innehåller mellanslag läggs till.
- Förhindra att dubbletter läggs till.
- Ta bort onödiga mellanslag före och efter titeln.
- Visa ett lämpligt meddelande om resultatet.

Använd strängmetoden `trim()` för att ta bort mellanslag i början och slutet av titeln.

Testa funktionen med följande anrop:

```ts
addTask("Learn React");
addTask("Learn React");
addTask("");
addTask("   ");
addTask("  Learn Python  ");
```

Exempel på resultat:

```text
Task added: Learn React
Task already exists!
Task title cannot be empty!
Task title cannot be empty!
Task added: Learn Python
```

Använd early return för att avsluta funktionen om titeln är ogiltig eller om uppgiften redan finns.

## 3. Skapa getTaskCount()

Skapa en funktion med namnet `getTaskCount()` som returnerar antalet uppgifter i arrayen.

Funktionen ska:

- Inte ta emot några parametrar.
- Returnera ett värde av typen `number`.
- Inte skriva ut resultatet själv.

Exempel på användning:

```ts
const totalTasks = getTaskCount();

console.log(`Total tasks: ${totalTasks}`);
```

Uppdatera därefter funktionen `displayTasks()` så att den använder `getTaskCount()` istället för att själv läsa av antalet uppgifter med `tasks.length` när statistiken skrivs ut.

## 4. Skapa searchTasks()

Skapa en funktion med namnet `searchTasks()` som söker efter uppgifter baserat på en söksträng.

Funktionen ska:

- Ta emot en parameter med namnet `query` av typen `string`.
- Returnera en array av strängar.
- Returnera samtliga uppgifter som innehåller söksträngen.
- Inte skilja mellan stora och små bokstäver.
- Returnera en tom array om inga uppgifter matchar.
- Inte förändra den ursprungliga arrayen.

Använd följande metoder:

- `filter()`
- `includes()`
- `toLowerCase()`

Exempel på användning:

```ts
const searchResults = searchTasks("learn");

console.log(searchResults);
```

Exempel på resultat:

```text
[
    'Learn TypeScript',
    'Learn Git',
    'Learn React',
    'Learn Python'
]
```

Testa även följande sökningar:

```ts
console.log(searchTasks("LEARN"));
console.log(searchTasks("css"));
console.log(searchTasks("portfolio"));
console.log(searchTasks("something"));
```

## 5. Skapa getSortedTasks()

Skapa en funktion med namnet `getSortedTasks()` som returnerar en alfabetiskt sorterad kopia av uppgiftslistan.

Funktionen ska:

- Inte ta emot några parametrar.
- Returnera en array av strängar.
- Sortera uppgifterna i stigande alfabetisk ordning.
- Inte förändra den ursprungliga arrayen.

Använd arraymetoden `toSorted()`.

Om din Node.js-version inte har stöd för `toSorted()` kan du istället kopiera arrayen med spread och därefter använda `sort()` på kopian.

Exempel på användning:

```ts
const sortedTasks = getSortedTasks();

console.log("Original tasks:");
console.log(tasks);

console.log("Sorted tasks:");
console.log(sortedTasks);
```

Kontrollera att originalet fortfarande har samma ordning som innan sorteringen.

## 6. Förbättra displayTasks()

Just nu kan funktionen `displayTasks()` endast presentera innehållet i arrayen `tasks`.

Ändra funktionen så att den istället tar emot en array av strängar som parameter.

Funktionen ska:

- Presentera den array som skickas in som argument.
- Använda `forEach()` för att skapa en numrerad lista.
- Visa antalet uppgifter i den mottagna arrayen.
- Visa ett meddelande om arrayen är tom.
- Ha den ursprungliga arrayen `tasks` som standardvärde för parametern.

Det ska fortfarande vara möjligt att anropa funktionen utan argument:

```ts
displayTasks();
```

Men det ska även vara möjligt att presentera sökresultat:

```ts
displayTasks(searchTasks("learn"));
```

Eller en sorterad uppgiftslista:

```ts
displayTasks(getSortedTasks());
```

Exempel på resultat vid en sökning:

```text
================================
          TASK TRACKER
================================

1. Learn TypeScript
2. Learn Git
3. Learn React
4. Learn Python

--------------------------------
Total tasks: 4
================================
```

Tänk på att antalet uppgifter som visas måste baseras på den array som skickas till funktionen, inte alltid på den ursprungliga uppgiftslistan.

Uppdatera därför även `getTaskCount()` så att den kan ta emot en array som parameter, med `tasks` som standardvärde.

## 7. Skapa getBackup()

Under gårdagens övning skapade vi en kopia av uppgiftslistan med hjälp av spread.

Flytta nu den funktionaliteten till en egen funktion med namnet `getBackup()`.

Funktionen ska:

- Inte ta emot några parametrar.
- Returnera en kopia av uppgiftslistan.
- Returnera en array av strängar.
- Använda spread för att skapa kopian.

Exempel på användning:

```ts
const backupTasks = getBackup();

backupTasks.push("Backup task");

console.log("Original tasks:");
console.log(tasks);

console.log("Backup tasks:");
console.log(backupTasks);
```

Kontrollera att den nya uppgiften endast finns i kopian.

## 8. Skapa clearTasks()

Skapa en funktion med namnet `clearTasks()` som tar bort samtliga uppgifter från den ursprungliga uppgiftslistan.

Funktionen ska:

- Inte ta emot några parametrar.
- Ha returtypen `void`.
- Ta bort samtliga element från arrayen.
- Visa ett meddelande när uppgiftslistan har tömts.

Exempel på användning:

```ts
clearTasks();
displayTasks();
```

Exempel på resultat:

```text
All tasks removed!

================================
          TASK TRACKER
================================

No tasks available.

--------------------------------
Total tasks: 0
================================
```

Använd `splice()` för att tömma arrayen.

Tänk på att arrayen är deklarerad med `const`. Du kan förändra dess innehåll, men inte tilldela variabeln en helt ny array.

## 9. Testa ditt program

Testa samtliga funktioner genom att anropa dem längst ner i `main.ts`.

Exempel:

```ts
// Add tasks
addTask("Learn React");
addTask("Learn Python");
addTask("Learn Git");
addTask("");
addTask("   ");

// Remove tasks
removeTask("Practice CSS");
removeTask("Learn Java");

// Check if tasks exist
console.log(taskExists("Learn Git"));
console.log(taskExists("Learn Java"));

// Display all tasks
displayTasks();

// Display task count
console.log(`Total tasks: ${getTaskCount()}`);

// Display search results
displayTasks(searchTasks("learn"));

// Display sorted tasks
displayTasks(getSortedTasks());

// Create a backup
const backupTasks = getBackup();
backupTasks.push("Backup task");

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);

// Clear all tasks
clearTasks();
displayTasks();

// Add tasks to the empty list
addTask("Learn TypeScript");
addTask("Learn Git");

displayTasks();
```

Kontrollera särskilt att:

- Tomma titlar inte kan läggas till.
- Dubbletter inte kan läggas till.
- Uppgifter kan tas bort.
- Uppgifter som inte finns hanteras korrekt.
- Sökningen fungerar oavsett stora och små bokstäver.
- Sökningar utan resultat fungerar.
- Sorteringen inte förändrar originalet.
- Backupen är oberoende av originalet.
- Uppgiftslistan kan tömmas.
- Nya uppgifter kan läggas till efter att listan har tömts.

## 10. Strukturera din kod

Dela upp innehållet i `main.ts` i tre huvudsakliga delar:

1. Data
2. Funktioner
3. Applikationskod

Exempel på struktur:

```ts
// ========================================
// Data
// ========================================

// Task collection


// ========================================
// Functions
// ========================================

// taskExists()
// addTask()
// removeTask()
// getTaskCount()
// searchTasks()
// getSortedTasks()
// displayTasks()
// getBackup()
// clearTasks()


// ========================================
// Application
// ========================================

// Function calls
```

Försök att hålla funktionerna små och tydliga.

Varje funktion bör ha ett tydligt ansvarsområde.

## Extra utmaningar (frivilligt)

### 1. Skapa getTaskTitles()

Skapa en funktion som returnerar en ny array där samtliga uppgiftstitlar har omvandlats till versaler.

Använd `map()` och `toUpperCase()`.

Originalet ska inte förändras.

### 2. Skapa getTaskTitleLengths()

Skapa en funktion som returnerar en array med längden på varje uppgiftstitel.

Använd `map()`.

Funktionen ska returnera en array av typen `number[]`.

### 3. Skapa hasLongTasks()

Skapa en funktion som tar emot ett nummer och kontrollerar om minst en uppgiftstitel är längre än det angivna antalet tecken.

Använd `some()`.

Exempel:

```ts
console.log(hasLongTasks(20));
```

Funktionen ska returnera ett boolean-värde.

### 4. Skapa getTotalCharacters()

Skapa en funktion som returnerar det totala antalet tecken i samtliga uppgiftstitlar.

Använd `reduce()`.

Funktionen ska returnera ett värde av typen `number`.

### 5. Förbättra hanteringen av dubbletter

Förbättra funktionen `taskExists()` så att den inte skiljer mellan stora och små bokstäver.

Följande titlar ska exempelvis betraktas som samma uppgift:

```text
Learn TypeScript
learn typescript
LEARN TYPESCRIPT
```

Använd `some()` och `toLowerCase()`.

## Kodkvalitet

Tänk på följande när du skriver din kod:

- Använd beskrivande engelska namn på funktioner och variabler.
- Använd camelCase.
- Typa funktionernas parametrar och returvärden.
- Använd `const` när en variabel inte behöver tilldelas ett nytt värde.
- Använd early return där det förbättrar läsbarheten.
- Återanvänd befintliga funktioner istället för att upprepa kod.
- Använd arrow functions som callbacks till arraymetoder.
- Undvik onödig kod.
- Använd kommentarer för att dela upp programmets olika delar.

Använd endast koncept som vi har gått igenom hittills. Vi kommer att introducera objekt och mer avancerade datamodeller under nästa lektion.

## Avsluta övningen

Kompilera och kör programmet:

```bash
npm run build
npm start
```

När du är färdig ska du committa och pusha dina förändringar till GitHub.

Exempel på commit-meddelande:

```text
feat: refactor task tracker with functions and array methods
```

## Checklista

- [ ] Jag har förbättrat `addTask()` så att tomma titlar inte accepteras.
- [ ] Jag förhindrar att dubbletter läggs till.
- [ ] Jag kan lägga till och ta bort uppgifter.
- [ ] Jag har skapat `getTaskCount()`.
- [ ] Jag har skapat `searchTasks()` med `filter()`.
- [ ] Min sökning fungerar oavsett stora och små bokstäver.
- [ ] Jag har skapat `getSortedTasks()`.
- [ ] Sorteringen förändrar inte originalet.
- [ ] Jag har förbättrat `displayTasks()` så att den kan presentera olika arrayer.
- [ ] Jag använder `forEach()` för att presentera uppgifterna.
- [ ] Jag har skapat `getBackup()`.
- [ ] Jag har skapat `clearTasks()`.
- [ ] Jag hanterar tomma uppgiftslistor.
- [ ] Jag återanvänder funktioner istället för att upprepa kod.
- [ ] Jag har strukturerat min kod i tydliga delar.
- [ ] Jag har testat samtliga funktioner.
- [ ] Projektet innehåller inga TypeScript-fel.
- [ ] Jag har committat och pushat mina förändringar till GitHub.

## Nästa steg

Under nästa lektion kommer vi att introducera objekt.

Vi kommer då att ersätta vår array av strängar med en array av uppgiftsobjekt. Varje uppgift kommer att kunna innehålla flera egenskaper, exempelvis:

- ID
- Titel
- Beskrivning
- Prioritet
- Status
- Uppskattad tidsåtgång
- Nedlagd tid

Vi kommer att återanvända och vidareutveckla de funktioner som vi har skapat under dagens övning.