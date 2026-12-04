# Contact Management System

A beginner-friendly MERN stack project built with React, Node.js, Express, MongoDB and Mongoose.

## Features
- Add, view, edit and delete contacts
- Search contacts by name, email or phone
- Filter contacts by category
- Mark/unmark favourite contacts
- Responsive dashboard UI
- Basic form validation

## Requirements
- Node.js (LTS)
- VS Code
- MongoDB local installation or a MongoDB Atlas database

## 1. Open the project
Extract the ZIP file, open the `Contact-Management-System` folder in VS Code.

## 2. Configure MongoDB
Open `server/.env.example`, copy its contents into a new file named `server/.env`.

For local MongoDB, use:
`MONGO_URI=mongodb://127.0.0.1:27017/contact_management`

For MongoDB Atlas, replace the value with your own connection string.

Do not share your `.env` file or publish it to GitHub.

## 3. Install backend packages
Open a VS Code terminal:

```bash
cd server
npm install
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.
Test `http://localhost:5000/api/health` in your browser.

## 4. Install frontend packages
Open a second terminal in VS Code:

```bash
cd client
npm install
```

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## API routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/contacts` | Get all contacts |
| GET | `/api/contacts/:id` | Get one contact |
| POST | `/api/contacts` | Add a contact |
| PUT | `/api/contacts/:id` | Update a contact |
| DELETE | `/api/contacts/:id` | Delete a contact |

## Beginner learning order
1. Start with `server/Server.js` and `server/db.js`.
2. Understand the schema in `server/model/Contact.js`.
3. Read the CRUD functions in `server/Controller/contactController.js`.
4. Read API endpoints in `server/Routes/contactRoutes.js`.
5. Start the React app and explore `client/src/App.jsx`.
6. Understand the form and card components.

## Troubleshooting
- If MongoDB does not connect, check that MongoDB is running and that `MONGO_URI` is correct.
- If port 5000 is busy, change `PORT` in `server/.env` and update the Vite proxy in `client/vite.config.js`.
- Keep the backend and frontend running in separate terminals.
