# Simple Tool Calling Application
A beginner-friendly Tool Calling Application built using HTML, CSS, and JavaScript, featuring five simple tools: Calculator, Weather, Currency Converter, Date and Time, and Google Search.

This project demonstrates how a user request can be processed, how an appropriate tool can be selected, and how the corresponding JavaScript function can be executed to return a result.

## Features

The application implements five simple tools:

1. **Calculator Tool** – Performs addition, subtraction, multiplication, and division.
2. **Weather Tool** – Displays sample weather information for supported cities.
3. **Currency Converter Tool** – Converts USD to INR using a predefined exchange rate.
4. **Date and Time Tool** – Displays the current date and time in the Indian time zone.
5. **Search Tool** – Opens Google Search with the user's query.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
Tool_Calling_App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. The user enters a request in the input field.
2. JavaScript analyzes the request using conditional statements.
3. The application identifies the appropriate tool.
4. The corresponding JavaScript function is executed.
5. The tool name and result are displayed on the webpage.

## How to Run

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder.

3. Open `index.html` in your web browser.

4. Enter a request and click Submit.

## Example Inputs

| User Input | Tool Selected |
|---|---|
| Calculate 25 + 30 | Calculator |
| Weather in Hyderabad | Weather |
| Convert 100 USD to INR | Currency Converter |
| What is the current time? | Date and Time |
| Search Python tutorials | Search |

## Limitations

- Weather information is based on predefined sample data, not live weather APIs.
- Currency conversion uses a fixed sample exchange rate of 1 USD = 90 INR.
- Tool selection is rule-based using JavaScript conditions, not AI-powered LLM tool calling.

## Learning Outcomes

- Understanding JavaScript functions.
- Implementing basic tool execution.
- Understanding conditional-based tool selection.
- Handling user input and displaying results.
- Understanding the fundamentals of tool calling.

## Author

Created as a beginner-level project to understand the fundamentals of Tool Calling using JavaScript.
