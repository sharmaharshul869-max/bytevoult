 // =========================
// ByteVault Frontend JS
// =========================

const apiURL = "http://localhost:3000";

// Check Backend Status
async function checkBackend() {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        console.log(data);

        const status = document.getElementById("server-status");

        if (status) {
            status.innerHTML = "🟢 Backend Connected";
            status.style.color = "lime";
        }

    } catch (error) {
        console.error(error);

        const status = document.getElementById("server-status");

        if (status) {
            status.innerHTML = "🔴 Backend Offline";
            status.style.color = "red";
        }
    }
}

window.onload = () => {
    checkBackend();
};