# User Directory Application

A responsive User Directory built with HTML, CSS, and Vanilla JavaScript. This application fetches user data from the JSONPlaceholder API and allows users to search, sort, and view detailed user profiles.

## Features Implemented
* **API Integration:** Asynchronous data fetching using modern `fetch` and `async/await`.
* **Search Functionality:** Real-time filtering by Name, Username, or Email.
* **Loading State:** CSS animated spinner displays while data is being fetched.
* **Error Handling:** Graceful fallback UI if the API request fails.
* **Responsive Design:** CSS Grid implementation ensuring a seamless layout across desktop, tablet, and mobile devices.
* **Bonus - Sorting:** Toggle sorting users alphabetically (A-Z / Z-A) by name.
* **Bonus - Dark/Light Theme:** Toggleable UI themes saved securely in browser `localStorage`.

## Steps to Run the Project
1. Clone or download the repository to your local machine.
2. Ensure you have the following files in the same directory:
   - `index.html`
   - `styles.css`
   - `script.js`
3. Simply open `index.html` in any modern web browser (Chrome, Firefox, Safari). No build tools or local servers are strictly required.

## Assumptions & Limitations
* **API Stability:** Assumes the JSONPlaceholder API remains available and maintains its current data structure.
* **Pagination:** Given the dataset is only 10 users, client-side pagination was omitted in favor of a clean, single-page scroll view. 
* **Data Mutability:** The search and sort functionalities operate on the client-side data array to minimize unnecessary network requests.
