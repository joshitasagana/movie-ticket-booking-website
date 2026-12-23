
function bookTicket() {

    let movie = document.getElementById("movie").value;

    let date = document.getElementById("date").value;

    let time = document.getElementById("time").value;

    let tickets = document.getElementById("tickets").value;

    let price = 150;

    if (date == "" || tickets < 1) {
        alert("Please enter valid booking details!");
    }

    else {

        let total = tickets * price;

        alert(
            "Booking Successful!\n" +
            "Movie: " + movie + "\n" +
            "Date: " + date + "\n" +
            "Time: " + time + "\n" +
            "Tickets: " + tickets + "\n" +
            "Total Amount: ₹" + total
        );

    }
}
