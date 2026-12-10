// <p>lane and simple</p> - CIS 181 term project
// Dakota Villanueva


// check in button on the home page
function checkIn() {
  let callsign = prompt("Tower to pilot: please state your callsign.");
  let message = document.getElementById("checkin-msg");

  // cancel or blank
  if (callsign === null || callsign.trim() === "") {
    message.textContent = "Tower: no callsign received. Try again when you're ready.";
  } else {
    message.textContent = "Tower: " + callsign.trim() + ", you're cleared for takeoff. Pick an era off the desk to start.";
  }
}

// only some pages have this button so check first
let checkinButton = document.getElementById("checkin-btn");

if (checkinButton) {
  checkinButton.addEventListener("click", checkIn);
}


// asks before you leave for another era
function insertTape(event) {
  let era = this.getAttribute("data-era");
  let ready = confirm("Insert tape: " + era + "?");

  // cancel = stay on the page
  if (!ready) {
    event.preventDefault();
  }
}

let mediaLinks = document.querySelectorAll(".media");

for (let i = 0; i < mediaLinks.length; i++) {
  mediaLinks[i].addEventListener("click", insertTape);
}


// radio the tower form (liner notes page)
let form = document.getElementById("radio-form");

if (form) {

  // highlight whatever box you're typing in
  let fields = form.querySelectorAll("input, select, textarea");

  for (let i = 0; i < fields.length; i++) {
    fields[i].addEventListener("focus", function () {
      this.classList.add("in-focus");
    });
    fields[i].addEventListener("blur", function () {
      this.classList.remove("in-focus");
    });
  }

  // live character count on the message
  let message = document.getElementById("message");
  let count = document.getElementById("char-count");

  function updateCount() {
    count.textContent = message.value.length;
  }

  message.addEventListener("input", updateCount);

  // there's no server so this just confirms and clears the form
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    alert("Transmission received, " + name + ". Thanks for radioing the tower!");
    form.reset();
    updateCount();
  });
}
