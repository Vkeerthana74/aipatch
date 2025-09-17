# AI Patch Backend

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Set up MongoDB:
   - Make sure MongoDB is running locally or provide a connection string in a `.env` file as `MONGO_URI`.
3. Start the server:
   ```sh
   npm run dev
   ```

## API Endpoints

- `GET /api/patches` — List all patches
- `POST /api/patches` — Create a patch
- `PUT /api/patches/:id` — Update a patch
- `DELETE /api/patches/:id` — Delete a patch

- `GET /api/vms` — List all VMs
- `POST /api/vms` — Create a VM
- `PUT /api/vms/:id` — Update a VM
- `DELETE /api/vms/:id` — Delete a VM

- `GET /api/alerts` — List all alerts
- `POST /api/alerts` — Create an alert
- `DELETE /api/alerts/:id` — Delete an alert

- `GET /api/compliance` — List all compliance records
- `POST /api/compliance` — Create a compliance record
- `PUT /api/compliance/:id` — Update a compliance record
- `DELETE /api/compliance/:id` — Delete a compliance record

## Notes
- You can connect your frontend to these endpoints for full functionality.
- For production, set up environment variables and secure your API.
