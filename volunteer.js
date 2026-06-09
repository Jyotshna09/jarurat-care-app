window.onload = function () {

    const form = document.getElementById("volunteerForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("volName").value;
        let phone = document.getElementById("volPhone").value;
        let skills = document.getElementById("volSkills").value;
        let availability = document.getElementById("availability").value;

        document.getElementById("volunteerResult").innerHTML =
        `
        <h3>✅ Registration Successful</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Skills:</b> ${skills}</p>
        <p><b>Availability:</b> ${availability}</p>
        <p>Thank you for volunteering with Jarurat Care!</p>
        `;

        form.reset();
    });

};