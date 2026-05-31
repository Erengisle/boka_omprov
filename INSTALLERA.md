# Installationsguide – Boka Omprov

## Steg 1 – Skapa Google Sheet

1. Gå till [Google Sheets](https://sheets.google.com) och skapa ett nytt kalkylark.
2. Notera URL:en – du behöver ID:t, dvs. den långa texten mellan `/d/` och `/edit`:  
   `https://docs.google.com/spreadsheets/d/`**`DITT_ID_HÄR`**`/edit`

## Steg 2 – Öppna Apps Script

1. I Sheets: **Tillägg → Apps Script**
2. Byt namn på projektet (t.ex. "Boka Omprov")

## Steg 3 – Klistra in kod

### `Code.gs`
- Ersätt innehållet i den befintliga filen med innehållet från `Code.gs` i repot.
- Fyll i dina värden högst upp i filen:
  ```js
  const SPREADSHEET_ID = 'KLISTRA_IN_DITT_SPREADSHEET_ID_HÄR';
  const TEACHER_EMAIL  = 'din@epost.se';
  ```

### `Index.html`
- Klicka på **+** (Ny fil) → **HTML**
- Döp filen till `Index` (exakt, utan filändelse – Apps Script lägger till `.html` automatiskt)
- Ersätt innehållet med innehållet från `Index.html` i repot.

## Steg 4 – Skapa flikar i sheetet

1. Tillbaka i Apps Script: Klicka på **Kör** och välj funktionen `setupSheets`.
2. Godkänn behörigheter (Google ber dig godkänna åtkomst till Sheets och Calendar).
3. Du ska nu ha tre flikar i ditt kalkylark: **Elever**, **Kurser**, **Omprov**.

## Steg 5 – Fyll i elevdata

Gå till fliken **Elever** och fyll i från rad 2:

| A: Klass | B: Namn | C: E-post |
|---|---|---|
| 9A | Anna Andersson | anna.andersson@edu.huddinge.se |
| 9A | Erik Eriksson | erik.eriksson@edu.huddinge.se |

## Steg 6 – Fyll i kurser och områden

Gå till fliken **Kurser** (en rad per område):

| A: Kurs | B: Område |
|---|---|
| Historia 1b | Antiken |
| Historia 1b | Medeltiden |
| Historia 1b | Imperialism |
| Samhällskunskap 1b | Demokrati |

Kurser utan förinställda områden kan du lämna tomma – du kan alltid skriva in ett eget område i formuläret.

## Steg 7 – Driftsätt webbappen

1. I Apps Script: **Driftsätt → Ny driftsättning**
2. Klicka på kugghjulet → **Webbapp**
3. Inställningar:
   - **Kör som:** Mig (din Google-adress)
   - **Vem har åtkomst:** Bara du (eller "Alla inom din organisation" om du vill testa från annan enhet)
4. Klicka **Driftsätt** och kopiera webbadressen.

Du kan nu öppna webbadressen i webbläsaren eller på mobilen.

## Kalenderinbjudningar

Appen skapar kalenderhändelser i **din** standardkalender och bjuder in eleven via deras e-postadress. Eleven får ett e-postmeddelande och kan acceptera/avböja från sin kalender.

---

## Uppdatera appen

När du ändrar koden: **Driftsätt → Hantera driftsättningar → Redigera → Ny version → Driftsätt**.
