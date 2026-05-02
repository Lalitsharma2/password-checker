const API = "http://127.0.0.1:5000";

// REAL-TIME ANALYSIS
document.getElementById("password").addEventListener("input", analyze);

// SHOW / HIDE PASSWORD
function togglePassword() {
    let input = document.getElementById("password");
    input.type = input.type === "password" ? "text" : "password";
}

// ANALYZE PASSWORD
async function analyze() {
    let password = document.getElementById("password").value;

    if (!password) {
        resetUI();
        return;
    }

    try {
        let res = await fetch(API + "/analyze", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({password})
        });

        let data = await res.json();

        // Progress bar
        document.getElementById("bar").style.width = data.score + "%";
        document.getElementById("bar").style.background = data.color;

        // Text
        document.getElementById("strength").innerText = data.strength;
        document.getElementById("crack").innerText = "Crack time: " + data.crack_time;
        document.getElementById("warning").innerText = data.warning;

    } catch (err) {
        console.error("Error:", err);
    }
}

// RESET UI
function resetUI() {
    document.getElementById("bar").style.width = "0%";
    document.getElementById("strength").innerText = "";
    document.getElementById("crack").innerText = "";
    document.getElementById("warning").innerText = "";
}

// GENERATE PASSWORDS
async function generatePasswords() {
    let length = document.getElementById("length").value;
    let numbers = document.getElementById("numbers").checked;
    let symbols = document.getElementById("symbols").checked;

    try {
        let res = await fetch(API + "/generate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({length, numbers, symbols})
        });

        let data = await res.json();

        let list = document.getElementById("suggestions");
        list.innerHTML = "";

        data.passwords.forEach(p => {
            let li = document.createElement("li");
            li.innerText = p;

            // COPY ON CLICK
            li.onclick = () => {
                navigator.clipboard.writeText(p);
                li.innerText = "Copied!";
                setTimeout(() => li.innerText = p, 1000);
            };

            list.appendChild(li);
        });

    } catch (err) {
        console.error("Error:", err);
    }
}

// DARK / LIGHT MODE
function toggleMode() {
    document.body.classList.toggle("light");
}