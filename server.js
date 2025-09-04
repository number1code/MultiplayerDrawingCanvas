// This is our simple Node.js WebSocket server.
// It uses the 'ws' library, a popular and easy-to-use WebSocket implementation.

// 1. Import the WebSocket library
const WebSocket = require('ws');

// 2. Create a WebSocket server on a specific port (e.g., 8080)
const wss = new WebSocket.Server({ port: 8080 });

// 3. A Set to store all connected clients.
// A Set is like an Array but only allows unique values, which is perfect for managing clients.
const clients = new Set();

// 4. Set up the 'connection' event listener.
// This code runs every time a new client (a browser) connects to our server.
wss.on('connection', (ws) => {
    // Add the new client to our Set of clients.
    clients.add(ws);
    console.log('New client connected. Total clients:', clients.size);

    // 5. Set up the 'message' event listener for each client.
    // This code runs whenever a message is received from a specific client.
    ws.on('message', (message) => {
        // We log the received message to the server's console.
        // The message arrives as a Buffer, so we convert it to a string.
        console.log('Received message =>', message.toString());

        // Now, we broadcast this message to ALL connected clients.
        for (const client of clients) {
            // We only send to clients that are currently open and ready.
            if (client.readyState === WebSocket.OPEN) {
                // We don't need to send the message back to the person who sent it,
                // because their drawing already appears on their own screen instantly.
                // However, for simplicity in this basic server, we'll send to everyone.
                // A more advanced server might check `if (client !== ws)`.
                client.send(message.toString());
            }
        }
    });

    // 6. Set up the 'close' event listener.
    // This code runs when a client disconnects.
    ws.on('close', () => {
        // Remove the disconnected client from our Set.
        clients.delete(ws);
        console.log('Client disconnected. Total clients:', clients.size);
    });

    // 7. Handle any errors.
    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

console.log('WebSocket server started on ws://localhost:8080');