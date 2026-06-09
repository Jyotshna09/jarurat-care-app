document.getElementById("supportForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let age =
    document.getElementById("age").value;

    let phone =
    document.getElementById("phone").value;

    let problem =
    document.getElementById("problem")
    .value.toLowerCase();

    let category = "";
    let priority = "";
    let suggestion = "";

    if(problem.includes("fever") ||
       problem.includes("headache"))
    {
        category = "General Health Issue";
        priority = "Medium";
        suggestion = "Drink water and contact a healthcare volunteer.";
    }

    else if(problem.includes("accident") ||
            problem.includes("bleeding"))
    {
        category = "Emergency";
        priority = "High";
        suggestion = "Seek immediate medical attention.";
    }

    else if(problem.includes("cough") ||
            problem.includes("cold"))
    {
        category = "Respiratory Issue";
        priority = "Medium";
        suggestion = "Monitor symptoms and consult a volunteer.";
    }

    else if(problem.includes("backache") ||
            problem.includes("back pain"))
    {
        category = "Musculoskeletal Issue";
        priority = "Medium";
        suggestion = "Consult a healthcare volunteer.";
    }

    else if(problem.includes("blind") ||
            problem.includes("vision") ||
            problem.includes("cannot see"))
    {
        category = "Vision Disability";
        priority = "High";
        suggestion = "Connect with disability support volunteers.";
    }

    else if(problem.includes("deaf") ||
            problem.includes("hearing") ||
            problem.includes("cannot hear"))
    {
        category = "Hearing Disability";
        priority = "High";
        suggestion = "Provide hearing support resources.";
    }

    else if(problem.includes("handicap") ||
            problem.includes("disabled") ||
            problem.includes("wheelchair"))
    {
        category = "Physical Disability";
        priority = "High";
        suggestion = "Connect with rehabilitation services.";
    }

    else if(problem.includes("mental") ||
            problem.includes("depression") ||
            problem.includes("anxiety") ||
            problem.includes("stress"))
    {
        category = "Mental Health Support";
        priority = "High";
        suggestion = "Recommend counseling support.";
    }

    else if(problem.includes("diabetes") ||
            problem.includes("sugar"))
    {
        category = "Chronic Disease";
        priority = "Medium";
        suggestion = "Regular monitoring recommended.";
    }

    else if(problem.includes("heart") ||
            problem.includes("chest pain"))
    {
        category = "Cardiac Issue";
        priority = "High";
        suggestion = "Immediate medical consultation recommended.";
    }

    else if(problem.includes("old age") ||
            problem.includes("elderly") ||
            problem.includes("senior citizen"))
    {
        category = "Elderly Care";
        priority = "Medium";
        suggestion = "Connect with elderly care volunteers.";
    }

    else
    {
        category = "General Support";
        priority = "Low";
        suggestion = "A volunteer will review your request.";
    }

    document.getElementById("result").innerHTML =
    `
    <h3>AI Analysis Result</h3>

    <p><b>Category:</b> ${category}</p>

    <p><b>Priority:</b> ${priority}</p>

    <p><b>Suggestion:</b> ${suggestion}</p>

    <p>✅ Request Submitted Successfully</p>
    `;

    let requests =
    JSON.parse(localStorage.getItem("requests"))
    || [];

    requests.push({
        name,
        age,
        phone,
        problem,
        category,
        priority
    });

    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );

});
function chatbotReply(){

    let question =
    document.getElementById("userQuestion")
    .value.toLowerCase();

    let answer = "";

    if(question.includes("service"))
    {
        answer =
        "We provide healthcare support, disability assistance, volunteer services and NGO guidance.";
    }

    else if(question.includes("volunteer"))
    {
        answer =
        "You can register as a volunteer using the Volunteer Registration page.";
    }

    else if(question.includes("free"))
    {
        answer =
        "Yes, all NGO support services are free.";
    }

    else if(question.includes("contact"))
    {
        answer =
        "Submit a support request and our volunteers will contact you.";
    }

    else if(question.includes("blind"))
    {
        answer =
        "We provide vision disability support and volunteer assistance.";
    }

    else if(question.includes("deaf"))
    {
        answer =
        "We provide hearing disability support services.";
    }

    else if(question.includes("disabled"))
    {
        answer =
        "We help people with physical disabilities through volunteers and support programs.";
    }

    else if(question.includes("mental"))
    {
        answer =
        "Mental health support and counseling guidance are available.";
    }

    else if(question.includes("elderly"))
    {
        answer =
        "We provide elderly care support through our volunteers.";
    }

    else if(question.includes("emergency"))
    {
        answer =
        "For emergencies, please seek immediate medical help and contact emergency services.";
    }

    else if(question.includes("diabetes"))
    {
        answer =
        "People with diabetes can receive health guidance and volunteer support.";
    }

    else
    {
        answer =
        "I am Jarurat Care Assistant. Try asking about services, volunteers, disability support, elderly care, mental health, diabetes or emergency help.";
    }

    document.getElementById("chatResult").innerHTML =
    "<b>Jarurat Care Assistant:</b><br>" + answer;
}