const assert = require("assert");

describe("API Automation Testing - Batch 13", function () {

    // Mengatur timeout menjadi 10 detik
    this.timeout(10000);

    // Variabel untuk menyimpan token
    let token;

    // TEST CASE 1: POST LOGIN
    it("TC-01 - POST Login", async function () {

        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username: "belajarbareng",
                    password: process.env.API_PASSWORD
                })
            }
        );

        // Mengambil response body
        const data = await response.json();

        // Assertion 1: Status Code
        assert.strictEqual(response.status, 200);

        // Assertion 2: Response Body
        assert.strictEqual(data.message, "Login successful");

        // Menyimpan token dari Login
        token = data.token;

        console.log("Login berhasil!");
        console.log("Token berhasil disimpan:", Boolean(token));

    });
 // TEST CASE 2: GET USERS
    it("TC-02 - GET Users", async function () {

        // Mengirim request GET Users
        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/users",
            {
                method: "GET",

                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        // Mengambil response body
        const data = await response.json();

        // Assertion 1: Status Code
        assert.strictEqual(response.status, 200);

        // Assertion 2: Response Body
        assert.ok(Array.isArray(data.users));

        console.log("GET Users berhasil!");

    });
 // TEST CASE 3: POST ADD USER POSITIVE
    it("TC-03 - POST Add User Positive", async function () {

        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/add-user",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },

                body: JSON.stringify({
                    username: "rizka_test04",
                    age: "35"
                })
            }
        );

        const data = await response.json();
        // Menampilkan hasil response API
        console.log("Status Code:", response.status);
        console.log("Response Body:", data);
        
        // Assertion 1: Status Code
        assert.strictEqual(response.status, 201);

        // Assertion 2: Response Body
        assert.strictEqual(data.username, "rizka_test04");

        console.log("POST Add User Positive berhasil!");

    });
    // TEST CASE 4: POST ADD USER NEGATIVE
    it("TC-04 - POST Add User Negative", async function () {

        const response = await fetch(
            "https://belajar-bareng.onrender.com/api/add-user",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },

                body: JSON.stringify({
                    username: "",
                    age: "25"
                })
            }
        );

        const data = await response.json();

        // Menampilkan hasil response API
        console.log("Status Code Negative:", response.status);
        console.log("Response Body Negative:", JSON.stringify(data, null, 2));;

        // Assertion 1: Status Code
        assert.strictEqual(response.status, 400);

        // Assertion 2: Response Body
        assert.strictEqual(data.error, "Missing username or age");

        console.log("POST Add User Negative berhasil!");

    });
});