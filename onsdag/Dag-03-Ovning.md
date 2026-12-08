# Task Tracker – Del 3: Arrayer och iteration

## Syfte

I den här övningen ska du vidareutveckla din Task Tracker så att programmet kan hantera flera uppgifter istället för bara en.

Du kommer att träna på:

- Typade arrayer
- Index och length
- Arraymetoder
- Loopar och iteration
- Villkor
- Kopiering av arrayer med spread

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

Fortsätt arbeta i `src/main.ts`.

Under den här övningen kommer vi tillfälligt att förenkla vår Task Tracker genom att endast lagra uppgifternas titlar. Information om prioritet, status och beskrivning kommer vi att återinföra när vi börjar arbeta med objekt.

## 2. Skapa en array med uppgifter

Skapa en typad array med namnet `tasks` som innehåller minst fem uppgifter.

Exempel på uppgifter:

- Learn TypeScript
- Practice CSS
- Learn Git
- Update portfolio
- Read documentation

Arrayen ska endast kunna innehålla strängar.

Skriv ut arrayen och kontrollera att alla uppgifter finns med.

## 3. Lägg till en uppgift

Skapa en variabel med namnet `newTask` som innehåller titeln på en ny uppgift.

Kontrollera om uppgiften redan finns i arrayen innan du lägger till den.

- Om uppgiften inte finns ska den läggas till.
- Om uppgiften redan finns ska ett meddelande visas.

Exempel:

```text
Task added: Learn React
```

eller:

```text
Task already exists!
```

Använd `includes()`, `push()` och en villkorssats.

Testa båda situationerna.

## 4. Ta bort en uppgift

Skapa en variabel med namnet `taskToRemove` som innehåller titeln på en uppgift som ska tas bort.

Programmet ska:

1. Söka efter uppgiftens index.
2. Kontrollera om uppgiften finns.
3. Ta bort uppgiften om den finns.
4. Visa ett meddelande om resultatet.

Exempel:

```text
Task removed: Practice CSS
```

eller:

```text
Task not found!
```

Använd `indexOf()` och `splice()`.

Tänk på att kontrollera indexet innan du försöker ta bort uppgiften.

## 5. Sök efter en uppgift

Skapa en variabel med namnet `searchTask` som innehåller titeln på en uppgift.

Kontrollera om uppgiften finns i arrayen och visa ett lämpligt meddelande.

Exempel:

```text
Search: Learn Git
Result: Task found!
```

eller:

```text
Search: Learn Python
Result: Task not found!
```

Använd `includes()` och en villkorssats.

## 6. Presentera alla uppgifter

Använd en `for`-loop för att skriva ut samtliga uppgifter i en numrerad lista.

Numreringen ska börja på 1, inte 0.

Visa även hur många uppgifter som finns totalt.

Exempel:

```text
================================
          TASK TRACKER
================================

1. Learn TypeScript
2. Learn Git
3. Update portfolio
4. Read documentation
5. Learn React

--------------------------------
Total tasks: 5
================================
```

Antalet uppgifter och numreringen ska anpassas automatiskt efter arrayens innehåll.

Du ska inte behöva ändra loopen om uppgifter läggs till eller tas bort.

## 7. Hantera en tom uppgiftslista

Programmet ska även fungera om det inte finns några uppgifter i arrayen.

Om arrayen är tom ska följande meddelande visas istället för den numrerade listan:

```text
No tasks available.
```

Det totala antalet uppgifter ska fortfarande visas.

Exempel:

```text
================================
          TASK TRACKER
================================

No tasks available.

--------------------------------
Total tasks: 0
================================
```

Använd `length` och en villkorssats.

## 8. Skapa en kopia av uppgiftslistan

Skapa en kopia av arrayen `tasks` med hjälp av spread-syntaxen.

Döp kopian till `backupTasks`.

Lägg därefter till en ny uppgift i kopian utan att förändra den ursprungliga arrayen.

Skriv ut båda arrayerna för att kontrollera att de har olika innehåll.

Exempel:

```text
Original tasks:
[ 'Learn TypeScript', 'Learn Git' ]

Backup tasks:
[ 'Learn TypeScript', 'Learn Git', 'Learn Python' ]
```

Kontrollera att den nya uppgiften endast finns i kopian.

## 9. Testa ditt program

Testa programmet med olika värden och kontrollera att det fungerar i följande situationer:

- En ny uppgift läggs till.
- En uppgift som redan finns försöker läggas till.
- En befintlig uppgift tas bort.
- En uppgift som inte finns försöker tas bort.
- En sökning hittar en uppgift.
- En sökning hittar ingen uppgift.
- Arrayen innehåller endast en uppgift.
- Arrayen är tom.
- En kopia av arrayen förändras utan att originalet påverkas.

Återställ sedan arrayen så att den innehåller några uppgifter inför nästa lektion.

## Extra utmaningar (frivilligt)

Gör dessa uppgifter om du är klar med de obligatoriska momenten.

### 1. Förhindra tomma uppgifter

Kontrollera att en uppgift inte är en tom sträng innan den läggs till i arrayen.

Visa ett lämpligt felmeddelande om titeln är tom.

### 2. Visa uppgifterna i omvänd ordning

Använd en `for`-loop för att skriva ut uppgifterna från sista till första.

Du ska inte förändra den ursprungliga arrayen.

### 3. Hoppa över tomma uppgifter

Skapa en array som även innehåller några tomma strängar.

Använd en `for...of`-loop tillsammans med `continue` för att endast skriva ut de uppgifter som har en titel.

### 4. Visa de tre första uppgifterna

Använd `slice()` för att skapa en ny array som innehåller de tre första uppgifterna.

Den ursprungliga arrayen ska inte förändras.

### 5. Visa den första och sista uppgiften

Använd index och `length` för att skriva ut den första och sista uppgiften.

Kontrollera först att arrayen inte är tom.

## Kodkvalitet

Tänk på att:

- Använda tydliga variabelnamn på engelska.
- Använda `const` där det är möjligt.
- Använda `let` när en variabel behöver tilldelas ett nytt värde.
- Använda template literals där det är lämpligt.
- Hålla koden strukturerad och lättläst.
- Använda kommentarer för att dela upp programmet i logiska delar.
- Undvika onödig kod.

Använd endast de koncept vi har gått igenom hittills. Du behöver inte skapa egna funktioner eller objekt ännu.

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

Gör en commit med dina förändringar och pusha dem till GitHub.

Exempel på commit-meddelande:

```text
feat: add task management with arrays and loops
```

## Checklista

- [ ] Jag har skapat en typad array med uppgifter.
- [ ] Jag kan lägga till nya uppgifter.
- [ ] Jag förhindrar att dubbletter läggs till.
- [ ] Jag kan ta bort uppgifter baserat på deras titel.
- [ ] Jag hanterar situationer där en uppgift inte finns.
- [ ] Jag kan söka efter en uppgift.
- [ ] Jag presenterar uppgifterna i en numrerad lista.
- [ ] Jag visar det totala antalet uppgifter.
- [ ] Jag hanterar en tom uppgiftslista.
- [ ] Jag kan kopiera en array utan att förändra originalet.
- [ ] Jag har testat programmet med olika värden.
- [ ] Projektet innehåller inga TypeScript-fel.
- [ ] Jag har committat och pushat mina förändringar till GitHub.

## Nästa steg

Under nästa lektion kommer vi att introducera funktioner.

Då ska vi strukturera om vår Task Tracker så att vi kan återanvända koden för att lägga till, ta bort, söka efter och presentera uppgifter utan att behöva upprepa samma kod på flera ställen.