# Forkify — JavaScript & AJAX

A **JavaScript-based Recipe Search Application** that integrates with the Forkify API using AJAX and the Fetch API. The project focuses on practicing asynchronous JavaScript, API integration, Promises, `async/await`, DOM manipulation, and dynamic data rendering through an interactive recipe browsing application.

## 🌐 Live Demo

[**View the Deployed Application**](https://abdelrahmankishk.github.io/Forkify/)

---

## 📌 Project Overview

Forkify is an interactive recipe search application that retrieves recipe data from an external API and dynamically displays the results.

Users can search for recipes by dish or ingredient, browse matching results, and select any recipe to retrieve its complete details, including ingredients, cooking time, servings, and the original recipe source.

The application communicates with the Forkify API through asynchronous HTTP requests using the JavaScript Fetch API. It processes JSON responses and updates the interface dynamically without requiring page reloads.

JavaScript handles API communication, asynchronous operations, search validation, loading states, error handling, and dynamic DOM manipulation, while HTML, CSS, and Tailwind CSS provide the application structure and presentation.

## ✨ Key Features

- **Recipe Search:** Retrieve recipes from the Forkify API based on user-entered dishes or ingredients.
- **Dynamic Recipe Display:** Generate recipe cards using data retrieved from API responses.
- **Recipe Details:** Fetch individual recipes using their unique IDs and display detailed information.
- **AJAX Integration:** Communicate with an external REST API using asynchronous HTTP requests through the Fetch API.
- **Asynchronous Operations:** Handle API requests using `async/await` and JavaScript Promises.
- **JSON Processing:** Parse API responses and extract the required recipe information.
- **Search Validation:** Validate search input and prevent empty or whitespace-only queries.
- **Loading Spinner:** Display a loading indicator while asynchronous API requests are being processed.
- **Error Handling:** Handle failed requests and display appropriate messages when recipes cannot be retrieved.
- **Interactive Recipe Modal:** Display recipe details in a modal with support for closing through the close button, backdrop click, and Escape key.

## 🛠️ Technologies & Tools

| **Technology** | **Purpose** |
|---|---|
| JavaScript (ES6+) | Application logic, asynchronous operations, event handling, and DOM manipulation |
| Fetch API | Sending asynchronous HTTP requests and retrieving external API data |
| AJAX | Communicating with the server and updating application content without page reloads |
| HTML5 | Structuring the search interface, recipe results, and details modal |
| CSS3 | Custom styling, animations, transitions, and responsive layouts |
| Tailwind CSS 4 | Responsive layouts, utility classes, and UI styling |
| Font Awesome | Interface icons |
| Forkify API | Providing recipe search results and detailed recipe information |
| GitHub Pages | Hosting and deploying the application |

## 💡 Technical Highlights

This project demonstrates practical use of asynchronous JavaScript and browser APIs:

- Using the Fetch API to send HTTP GET requests to external API endpoints.
- Implementing asynchronous functions with `async/await` to handle network requests.
- Processing Fetch API responses using `response.json()`.
- Working with JavaScript Promises and `try/catch` for asynchronous error handling.
- Retrieving recipe collections through API search queries.
- Fetching individual recipe details using dynamically supplied recipe IDs.
- Extracting and handling nested JSON response objects and arrays.
- Dynamically generating recipe cards using template literals and DOM manipulation.
- Using array methods such as `map()` and `join()` to transform ingredient objects into HTML elements.
- Using destructuring to extract ingredient properties from API response objects.
- Separating API communication, data processing, validation, and rendering into reusable JavaScript functions.
- Managing asynchronous loading states by displaying and hiding a loading spinner.
- Handling API errors and updating the interface with appropriate error messages.
- Implementing modal interactions and event listeners for dynamically displayed content.

## 🔌 API Integration

The application uses the **Forkify API v2** to retrieve recipe information.

**API Documentation:** [Forkify API](https://forkify-api.jonas.io/)

The application primarily uses two endpoints:

**1. Search Recipes**

```http
GET /api/v2/recipes?search=pizza
```

Retrieves recipes matching the provided search query.

**2. Get Recipe Details**

```http
GET /api/v2/recipes/{id}
```

Retrieves the complete information for a specific recipe using its unique ID.

The retrieved JSON data is processed by JavaScript and used to dynamically update the application interface without refreshing the page.

---

**Status:** Completed and deployed using GitHub Pages.
