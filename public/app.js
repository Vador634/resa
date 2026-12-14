async function loadRooms() {
  const res = await fetch("/api/rooms");
  const rooms = await res.json();
  const options = rooms.map(
    (r) => new Option(`${r.name} (${r.capacity} places)`, r.id),
  );
  document.getElementById("room").replaceChildren(...options);
}

function formatDate(value) {
  return new Date(value.replace(" ", "T")).toLocaleString("fr-FR");
}

function render(bookings) {
  const items = bookings.map((b) => {
    const item = document.createElement("div");
    item.className = "booking";

    const what = document.createElement("div");
    const room = document.createElement("b");
    room.textContent = b.room;
    what.append(room, ` — ${b.title}`); // une chaîne passée à append() devient du texte

    const when = document.createElement("div");
    when.className = "when";
    when.textContent = `${formatDate(b.start_at)} → ${formatDate(b.end_at)}`;

    item.append(what, when);
    return item;
  });
  document.getElementById("bookings").replaceChildren(...items);
}

async function loadBookings() {
  const res = await fetch("/api/bookings");
  render(await res.json());
}

async function search() {
  const q = document.getElementById("q").value;
  const res = await fetch("/api/bookings/search?q=" + encodeURIComponent(q));
  render(await res.json());
}

async function book() {
  const body = {
    roomId: document.getElementById("room").value,
    title: document.getElementById("title").value,
    start: document.getElementById("start").value,
    end: document.getElementById("end").value,
  };
  const res = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  document.getElementById("message").textContent = res.ok
    ? "Réservation enregistrée"
    : data.error;
  loadBookings();
}

document.querySelector(".btn").addEventListener("click", book);
document.getElementById("q").addEventListener("keyup", search);

loadRooms();
loadBookings();
