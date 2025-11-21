# Ridge Park CRM

A full-stack Real Estate CRM featuring Admin and Agent dashboards with a dark, aesthetic UI.

## 🚀 Running the Frontend (React)

This project uses React + Vite.

1.  **Install dependencies:** `npm install`
2.  **Start the dev server:** `npm run dev`
3.  **Login:**
    *   **Admin:** `admin@user.com` / `123456`
    *   **Agent:** `agent@user.com` / `123456`

*Note: The frontend currently uses a `mockApi.ts` service to simulate the backend so you can view the UI immediately without setting up MongoDB.*

## 🛠️ Setting up the Backend (Node/Express/MongoDB)

The backend code files are located in the `server_reference/` folder. These files are not used by the React preview but are ready for you to move to a separate server.

1.  Create a new folder `server`.
2.  Initialize: `npm init -y`
3.  Install backend deps: `npm install express mongoose cors dotenv bcryptjs jsonwebtoken`
4.  Install dev deps: `npm install -D typescript ts-node @types/express @types/node @types/cors @types/bcryptjs @types/jsonwebtoken`
5.  Copy the files from `server_reference/` into your `server/src` folder.
6.  Create a `.env` file in your server root:
    ```
    MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/ridgepark
    JWT_SECRET=your_super_secret_key
    PORT=5000
    ```
7.  Run server: `npx ts-node src/server.ts`

## ☁️ Deployment

### Frontend (Netlify)
1.  Push this repo to GitHub.
2.  Connect to Netlify.
3.  Build command: `npm run build`
4.  Publish directory: `dist`

### Backend (Render/Vercel)
1.  Push your separate server folder to GitHub.
2.  Connect to Render (Web Service).
3.  Set Environment Variables (`MONGO_URI`, `JWT_SECRET`).
4.  Build Command: `npm install && npm run build`
5.  Start Command: `node dist/server.js`
