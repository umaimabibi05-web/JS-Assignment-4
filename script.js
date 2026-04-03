function startApp() {
    var choice = prompt("Choose Activity:\n1) Forward Counting\n2) Backward Counting\n3) Multiplication Table");
    var start, end, outputHTML = "";
    var activityLabel = "";
    var rangeLabel = "";

    if (choice == "1" || choice == "2") {
        start = +prompt("Start Number:");
        end = +prompt("End Number:");

        if (choice == "1" && (isNaN(start) || isNaN(end) || start > end)) {
            alert("❌ Invalid Range!"); return;
        }
        if (choice == "2" && (isNaN(start) || isNaN(end) || start < end)) {
            alert("❌ Invalid Range!"); return;
        }

        activityLabel = (choice == "1") ? "Forward Counting" : "Backward Counting";
        rangeLabel = "Counting from " + start + " to " + end;

        for (let i = start; (choice == "1" ? i <= end : i >= end); (choice == "1" ? i++ : i--)) {
            outputHTML += `<span class="number-item">${i}</span>`;
        }
    }

    else if (choice == "3") {
        var num = +prompt("Table Number:");
        start = +prompt("Start:");
        end = +prompt("End:");
        if (isNaN(num) || isNaN(start) || isNaN(end) || start > end) {
            alert("❌ Invalid Input!"); return;
        }
        activityLabel = "Multiplication Table";
        rangeLabel = "Table of " + num;
        for (let i = start; i <= end; i++) {
            outputHTML += `<div class="table-row">${num} x ${i} = ${num * i}</div>`;
        }
    }
    else {
        alert("❌ Invalid Choice!"); return;
    }


    document.getElementById("resultBox").style.display = "block";
    document.getElementById("activityName").innerText = activityLabel;
    document.getElementById("rangeDisplay").innerText = rangeLabel;
    document.getElementById("output").innerHTML = outputHTML;

    var container = document.querySelector('.container');
    container.scrollTop = container.scrollHeight;
}