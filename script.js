document.getElementById("bookingForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const bookingDetails = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    from: document.getElementById("from").value,
    to: document.getElementById("to").value,
    date: document.getElementById("date").value,
    classType: document.getElementById("class").value,
    passengers: document.getElementById("passengers").value
  };

  localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));

  window.location.href = "confirmation.html";
});
