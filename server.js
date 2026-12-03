/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, "0");
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */
const express = require("express");
const server = express();

server.use(express.json());

server.listen(PORT, () => {
  console.log("Server is running on http://localhost:3000");
});

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
 * Skriv din kod här nedanför: ** */
server.get("/tasks", (req, res) => {
  res.send(tasks);
});

/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 *
 * Skriv din kod här nedanför: ** */

// Skapar en POST-endpoint på adressen /tasks för att lägga till en ny uppgift
server.post("/tasks", (req, res) => {
  // Hämtar title och dueDate som användaren skickade med i anropets body
  const title = req.body.title;
  const dueDate = req.body.dueDate;

  // Om title saknas eller är tom: svara med statuskod 422 (felaktig indata) och avbryt
  if (!title) {
    res.status(422).send("Title saknas");
    return;
  }

  // Bygger ett objekt för den nya uppgiften med alla fält som krävs
  const newTask = {
    id: nextId(),
    title: title,
    dueDate: dueDate,
    done: false, // En nyskapad uppgift är inte klar ännu
  };

  // Lägger till den nya uppgiften sist i tasks-arrayen
  tasks.push(newTask);

  // Skickar tillbaka den skapade uppgiften med statuskod 201 (Created)
  res.status(201).send(newTask);
});

/* ** Uppgift 4:
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 * Skriv din kod här nedanför: ** */

// Skapar en GET-endpoint som tar emot ett id i URL:en, t.ex. /tasks/1
server.get("/tasks/:id", (req, res) => {
  // Hämtar id-värdet från URL-parametern :id
  const id = req.params.id;

  // Letar upp den task i tasks-arrayen som har samma id
  const task = tasks.find((item) => String(item.id) === id);

  // Om ingen task hittades: svara med 404 och avsluta
  if (!task) {
    res.status(404).send("Task hittades inte");
    return;
  }

  // Skickar tillbaka den task som hittades
  res.status(200).send(task);
});
