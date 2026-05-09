const attacks = {
    normal: {
        title: "✅ Normal Request",
        safe: true,
        flow: "You -> Vulnerable Server -> https://example.com",
        explanation: "A legitimate request. The server fetches an external URL and returns the content. This is the intended behavior.",
        output: `HTTP/1.1 200 OK Content-Type text/html
        <html>
        <h1>Example Domain</h1>
        <p>This domain is for usein examples.</p>
        </html>`
    },
    internal: {
        title: "💥 Internal Network Access",
        safe: false,
        flow: "You -> Vulnerable Server -> http://192.168.1.1/admin",
        explanation: "The server is tricked into accessing an internal IP address. Internal services are not exposed to the internet but the server can reach them directly.",
        output: `HTTP/1.1 200 OK Content-Type text/html
        <html>
        <h1>Internal Admin Panel</h1>
        <p>Welcome, admin!</p>
        <p>Database: mysql://internal-db:3306</p>
        <p>Secret Key: sk_live_abc123xyz</p>
        </html>`
    },
    metadata: {
        title: "☁️ Cloud Metadata Theft",
        safe: false,
        flow: "You -> Vulnerable Server -> http://169.254.169.254/latest/meta-data/",
        explanation: "Cloud servers (AWS, GCP) have a special internal IP that returns server credentials. Only accessible from inside the server - perfect for SSRF.",
        output: `HTTP/1.1 200 OK 
        {
        "Code": "Success",
        "AccessKeyId": "ASIA1234567890EXAMPLE",
        "SecretAccessKey": "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "Token": "AQoXnyc4lcK4w4OIaYnuFgZD...",
        "Expiration": "2026-01-01T00:00:00Z"
        }`
    },
    localhost: {
        title: "🏠 Localhost Bypass",
        safe: false,
        flow: "You -> Vulnerable Server -> http://localhost:8080/admin",
        explanation: "The admin panel only allows access from localhost. By making the server request its own localhost, the attacker bypasses the restriction.",
        output: `HTTP/1.1 200 OK
        Content-Type: text/html 
        <html>
        <h1>Admin Dashboard</h1>
        <p>Users: 15,420</p>
        <p>Revenue: $1,250,000</p>
        <a href="/admin/delete-all-users">Delete All Users</a>
        </html>`
    }
};
function showAttack(type) {
    const attack = attacks[type];

    document.querySelectorAll(".attack-card").forEach(card => {
        card.classList.remove("active", "active-safe");
    });
    event.currentTarget.classList.add(attack.safe ? "active-safe" : "active");

    document.querySelectorAll(".box, .arrow").forEach(el => {
        el.classList.remove("active");
    });
    if (!attack.safe) {
        document.querySelectorAll(".box, .arrow").forEach(el => {
            el.classList.add("active");
        });
    }
    document.getElementById("result-area").classList.remove("hidden");
    const titleClass = attack.safe ? "safe" : "danger";

    document.getElementById("result-box").innerHTML = `
    <div class="result-title ${titleClass}">${attack.title}</div>
    <div class="request-flow">${attack.flow}</div>
    <div class="explanation">${attack.explanation}</div>
    <div class="file-output">${attack.output}</div>
    `;
}