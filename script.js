// Get HTML elements using their IDs
const userInput = document.getElementById("userInput");
const submitBtn = document.getElementById("submitBtn");
const toolInfo = document.getElementById("toolInfo");
const result = document.getElementById("result");


// ==========================================
// TOOL 1: CALCULATOR
// ==========================================

// Performs basic mathematical operations
function calculatorTool(expression) {

    // Extract numbers and operator from the expression using Regex
    const match = expression.match( //return an array
        /^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/
    );

    if (!match) {
        return "Invalid calculation. Example: 25 + 30";
    }

    const num1 = Number(match[1]);
    const operator = match[2];
    const num2 = Number(match[3]);

    switch (operator) {
        case "+":
            return num1 + num2;

        case "-":
            return num1 - num2;

        case "*":
            return num1 * num2;

        case "/":
            if (num2 === 0) {
                return "Cannot divide by zero.";
            }
            return num1 / num2;
    }
}


// ==========================================
// TOOL 2: WEATHER
// ==========================================

// Returns sample weather information for a city
function weatherTool(city) {

    const weatherData = {
        hyderabad: "Sunny, 30°C",
        mumbai: "Cloudy, 28°C",
        delhi: "Partly cloudy, 25°C",
        chennai: "Humid, 32°C",
        bangalore: "Rainy, 24°C"
    };

    const cityName = city.toLowerCase().trim();

    return weatherData[cityName] || "Weather information not available for this city.";
}


// ==========================================
// TOOL 3: CURRENCY CONVERTER
// ==========================================

// Converts USD into INR using a sample exchange rate
function currencyTool(amount) {

    const exchangeRate = 90;

    const convertedAmount = amount * exchangeRate;

    return `${amount} USD = ${convertedAmount.toFixed(2)} INR`; //rounded to 2 digits after decimal point (as string)
}


// ==========================================
// TOOL 4: DATE AND TIME
// ==========================================

// Returns the current date and time
function dateTimeTool() {

    const currentDate = new Date(); //Date() is a built-in js class
//toLocaleString() -> built-in method to convert Date object to human-readable date & time string
    return currentDate.toLocaleString("en-IN", { 
        timeZone: "Asia/Kolkata",
        dateStyle: "full",
        timeStyle: "medium"
    });
}


// ==========================================
// TOOL 5: SEARCH
// ==========================================

// Opens Google search for the given query
function searchTool(query) { //takes user query

    const searchURL = //create search url
        "https://www.google.com/search?q=" +
        encodeURIComponent(query); //convert query to url-safe format

    window.open(searchURL, "_blank"); //open google

    return `Searching Google for: ${query}`; //confirm message
}


// ==========================================
// TOOL SELECTION AND EXECUTION
// ==========================================

// Identifies the appropriate tool based on user input
function handleRequest() {

    const input = userInput.value.trim().toLowerCase();

    let selectedTool = "";
    let output = "";

    // Validate empty input
    if (!input) {
        alert("Please enter a request.");
        return;
    }

    // Hide previous results
    toolInfo.style.display = "none";
    result.style.display = "none";


    // Select Calculator Tool
    if (
        input.startsWith("calculate") ||
        input.startsWith("what is") ||
        input.startsWith("add") ||
        input.startsWith("subtract") ||
        input.startsWith("multiply") ||
        input.startsWith("divide")
    ) {

        // Extract the mathematical expression
        const expression = input
            .replace(/^(calculate|what is|add|subtract|multiply|divide)\s*/i, "");

        selectedTool = "Calculator Tool";
        output = calculatorTool(expression);
    }


    // Select Weather Tool
    else if (input.includes("weather")) {

        const city = input
            .replace(/.*weather(?:\s+in)?\s*/i, "");

        selectedTool = "Weather Tool";
        output = weatherTool(city);
    }


    // Select Currency Converter Tool
    else if (input.includes("convert") && input.includes("usd")) {

        const amountMatch = input.match(/\d+(?:\.\d+)?/);

        if (!amountMatch) {
            selectedTool = "Currency Converter Tool";
            output = "Please provide an amount. Example: Convert 100 USD to INR.";
        } else {
            const amount = Number(amountMatch[0]);

            selectedTool = "Currency Converter Tool";
            output = currencyTool(amount);
        }
    }


    // Select Date and Time Tool
    else if (
        input.includes("time") ||
        input.includes("date")
    ) {

        selectedTool = "Date and Time Tool";
        output = dateTimeTool();
    }


    // Select Search Tool
    else if (input.startsWith("search")) {

        const query = input.replace(/^search\s*/i, "");

        selectedTool = "Search Tool";

        if (!query) {
            output = "Please enter something to search.";
        } else {
            output = searchTool(query);
        }
    }


    // Handle requests that do not match any tool
    else {
        selectedTool = "No Tool Selected";
        output = "Sorry, I couldn't identify the required tool.";
    }


    // Display the selected tool name
    toolInfo.textContent = "Tool Called: " + selectedTool;
    toolInfo.style.display = "block";

    // Display the tool execution result
    result.textContent = "Result: " + output;
    result.style.display = "block";
}


// Execute the handleRequest function when Submit is clicked
submitBtn.addEventListener("click", handleRequest);


// Also execute when the user presses Enter
userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        handleRequest();
    }

});

