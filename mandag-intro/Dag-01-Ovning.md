# Övning – Kom igång med TypeScript

## Syfte

I den här övningen ska du sätta upp utvecklingsmiljön för vårt kommande Task Tracker-projekt och testa att du kan skriva, kompilera och köra TypeScript-kod.

Projektet kommer vi att vidareutveckla tillsammans under de kommande veckorna.

## 1. Kontrollera utvecklingsmiljön

- Kontrollera att Node.js och npm är installerade.
- Kontrollera versionsnumren med hjälp av terminalen i VS Code.

## 2. Skapa projektet

- Skapa en projektmapp med namnet `task-tracker`.
- Öppna projektet i VS Code.
- Initiera ett npm-projekt.
- Anpassa informationen i `package.json`.
- Lägg till `"type": "module"` i `package.json`.
- Installera TypeScript lokalt som ett utvecklingsberoende.
- Skapa en `tsconfig.json`.
- Skapa en `.gitignore` som ignorerar `node_modules/` och `dist/`.

### Konfigurera TypeScript

Ersätt innehållet i `tsconfig.json` med följande konfiguration:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "noEmitOnError": true,
    "sourceMap": true
  },
  "include": ["src/**/*.ts"]
}
```

Detta är den konfiguration vi kommer att använda som utgångspunkt under kursen.

Använd materialet från förmiddagens genomgång om du behöver repetera vad de olika inställningarna innebär.

## 3. Skriv ditt första TypeScript-program

Skapa mappen `src` och filen `main.ts`.

Skriv följande kod:

```ts
console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
```

- Kompilera projektet.
- Kör den genererade JavaScript-filen med Node.js.
- Undersök innehållet i `dist` och jämför JavaScript-filen med din TypeScript-fil.

## 4. Konfigurera npm scripts

Skapa följande scripts i `package.json` enligt förmiddagens genomgång:

- `build`
- `start`
- `watch`

Testa att samtliga kommandon fungerar.

## 5. Testa watch mode

- Öppna två terminaler i VS Code.
- Starta watch mode i den ena terminalen och använd den andra för att köra programmet.
- Ändra innehållet i `main.ts`.
- Kontrollera att JavaScript-koden uppdateras automatiskt när du sparar filen.
- Kör programmet igen och kontrollera resultatet.

## 6. Testa TypeScripts typkontroll

Lägg till följande kod i `main.ts`:

```ts
let taskTitle: string = "Learn TypeScript";

console.log(taskTitle);

taskTitle = 42;
```

Undersök följande:

- Vilket felmeddelande visas i VS Code?
- Vad händer i terminalen där watch mode körs?
- Uppdateras den genererade JavaScript-filen?
- Varför uppstår felet?

Korrigera sedan felet och kontrollera att programmet fungerar igen.

## 7. Versionshantera projektet

- Initiera ett Git-repository.
- Kontrollera att `.gitignore` fungerar.
- Skapa en första commit.
- Publicera projektet på GitHub.

Vi kommer att fortsätta arbeta med samma projekt under kommande lektioner.

## Förväntad projektstruktur

När du är klar bör ditt lokala projekt ha följande struktur:

```text
task-tracker/
├── dist/
│   ├── main.js
│   └── main.js.map
├── node_modules/
├── src/
│   └── main.ts
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

Observera att `node_modules/` och `dist/` inte ska finnas i ditt GitHub-repository.

## Checklista

Kontrollera att du har uppnått följande innan du avslutar övningen:

- [ ] Node.js och npm är installerade.
- [ ] TypeScript är installerat lokalt i projektet.
- [ ] Projektet har en korrekt konfigurerad `tsconfig.json`.
- [ ] Jag har lagt till `"type": "module"` i `package.json`.
- [ ] Jag kan kompilera TypeScript till JavaScript.
- [ ] Jag kan köra programmet med Node.js.
- [ ] Samtliga npm scripts fungerar.
- [ ] Jag kan starta och avsluta watch mode.
- [ ] Jag förstår skillnaden mellan kompilering och exekvering.
- [ ] Jag kan upptäcka och korrigera ett enkelt typfel.
- [ ] Projektet är versionshanterat med Git och publicerat på GitHub.

## Att tänka på

Du behöver inte skapa någon funktionalitet för Task Tracker ännu. Vi kommer att bygga vidare på projektet steg för steg under kommande lektioner.

**Dagens mål är en fungerande utvecklingsmiljö, inte en fungerande applikation.**
