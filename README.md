# Real-Time Multiplayer Drawing App

A lightweight, real-time, browser-based drawing application that allows multiple users to draw on a shared canvas simultaneously. This project is a practical demonstration of client-server communication using **WebSockets**, built with vanilla JavaScript, HTML, and CSS.

The application features a simple lobby, basic drawing tools, and a local Node.js server to manage the real-time data transfer.

---

### ✨ Features

*   **Real-Time Multiplayer:** Drawings appear on all connected clients' screens instantly.
*   **Simple Lobby System:** Users can enter a name to join a shared drawing session.
*   **Basic Drawing Tools:** Includes a palette of 20 colors and 3 different brush sizes.
*   **Lightweight Client-Server Architecture:** Utilizes a minimal Node.js server to broadcast drawing data efficiently.
*   **Client-Side Rendering:** All drawing is handled by the client's browser on an HTML5 `<canvas>` element.

### 🛠️ Technologies Used

*   **Front-End:** HTML5, CSS3, JavaScript (ES6+)
*   **Graphics:** HTML5 `<canvas>` API
*   **Networking:** WebSockets
*   **Back-End:** Node.js
*   **WebSocket Library:** `ws` (a popular and simple WebSocket library for Node.js)

### 🚀 How to Run This Project

This project has two parts: the **server** (which manages connections) and the **client** (the webpage you interact with). You need to run both to see the multiplayer functionality.

#### Prerequisites

*   You must have [Node.js](https://nodejs.org/) installed on your computer (which includes `npm`).

#### Step 1: Server Setup

First, we need to start the WebSocket server.

1.  Clone this repository to your local machine.
2.  Open a terminal or command prompt and navigate to the project's root directory.
    ```bash
    cd path/to/your/project
    ```
3.  Install the necessary dependencies (in this case, the `ws` library).
    ```bash
    npm install
    ```
4.  Start the server.
    ```bash
    node server.js
    ```
5.  You should see the message `WebSocket server started on ws://localhost:8080`. **Leave this terminal window open!** It is now your running server.

#### Step 2: Client Setup & Testing Multiplayer

Now that the server is running, you can open the application in your browser.

1.  The easiest way to run the client is with a live-server extension. If you are using VS Code, right-click on the `drawing_app.html` file and select **"Open with Live Server"**.
2.  This will open a new browser tab at an address like `http://127.0.0.1:5500/drawing_app.html`. This is your first player!
3.  **To test the multiplayer functionality,** open one or more **new browser tabs or windows** and paste the same address (`http://127.0.0.1:5500/drawing_app.html`). Each tab will act as a separate player.
4.  In each tab, enter a unique name and click "Join Session."
5.  Start drawing in one window, and you will see your strokes appear in real-time in all the other windows!

### How It Works

This application uses a simple but powerful client-server model:

*   **The Client (`drawing_app.html`):** When a user draws, the JavaScript captures the mouse coordinates, color, and brush size. It packages this information into a JSON object and sends it to the server via its WebSocket connection.
*   **The Server (`server.js`):** The Node.js server's only job is to act as a broadcaster. When it receives a message (a JSON object with drawing data) from any single client, it immediately forwards that exact message to **every other connected client**.
*   **The Real-Time Effect:** When the other clients receive the broadcasted message, their JavaScript decodes the JSON and calls a function to draw the same line segment on their own canvas, creating the illusion that everyone is drawing on a single, shared surface.
