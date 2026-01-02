let power = 0;
let temp = 28;
let smartOn = false;

/* ---------- SIGNUP ---------- */
function signup() {
    let msg = document.getElementById("signupMsg");
    msg.innerText = "Signup button clicked";
    msg.style.color = "lightgreen";
}

/* ---------- LOGIN ---------- */
function login() {
    let msg = document.getElementById("loginMsg");
    msg.innerText = "Login button clicked";
    msg.style.color = "lightgreen";
}

/* ---------- DEVICE CONTROLS ---------- */
function toggle(id, watt) {
    let el = document.getElementById(id);
    if (!el) return;

    if (el.innerText === "OFF") {
        el.innerText = "ON";
        el.className = "on";
        power += watt;
    } else {
        el.innerText = "OFF";
        el.className = "off";
        power -= watt;
    }
    update();
}

function toggleAC() {
    let el = document.getElementById("ac");
    if (!el) return;

    if (el.innerText === "OFF") {
        el.innerText = "ON";
        el.className = "on";
        power += 1500;
        temp -= 4;
    } else {
        el.innerText = "OFF";
        el.className = "off";
        power -= 1500;
        temp += 4;
    }
    update();
}

/* ---------- UPDATE UI ---------- */
function update() {
    let p = document.getElementById("power");
    let t = document.getElementById("temp");

    if (p) p.innerText = power + " W";
    if (t) t.innerText = temp + "°C";
}

/* ---------- SMART MODE ---------- */
function smartMode() {
    let badge = document.getElementById("smartStatus");

    if (!smartOn) {
        setDevice("light", true);
        setDevice("fan", true);
        setDevice("ac", true);

        badge.innerText = "Smart Mode ON";
        badge.className = "badge on";
        smartOn = true;
    } else {
        setDevice("light", false);
        setDevice("fan", false);
        setDevice("ac", false);

        badge.innerText = "Smart Mode OFF";
        badge.className = "badge off";
        smartOn = false;
    }
}

function setDevice(id, on) {
    let el = document.getElementById(id);
    if (!el) return;

    el.innerText = on ? "ON" : "OFF";
    el.className = on ? "on" : "off";
}

/* ---------- THEME ---------- */
function toggleMode() {
    document.body.classList.toggle("light-mode");
}
