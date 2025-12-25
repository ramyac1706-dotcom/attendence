let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

function markPresent() {
    addRecord("Present");
}

function markAbsent() {
    addRecord("Absent");
}

function addRecord(status) {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Enter student name");
        return;
    }

    let record = {
        name: name,
        status: status,
        date: new Date().toLocaleDateString()
    };

    attendance.push(record);
    localStorage.setItem("attendance", JSON.stringify(attendance));

    document.getElementById("name").value = "";
    displayRecords();
}

function displayRecords() {
    let table = document.getElementById("records");
    table.innerHTML = "";

    attendance.forEach(r => {
        let row = `<tr>
                    <td>${r.name}</td>
                    <td>${r.status}</td>
                    <td>${r.date}</td>
                   </tr>`;
        table.innerHTML += row;
    });
}

displayRecords();
