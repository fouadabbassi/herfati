# CORS Setup Guide

## Issue
You're experiencing CORS errors when the frontend (localhost:3000) tries to communicate with the backend (127.0.0.1:8000).

## Solution

### 1. Create Frontend .env File

Create a file named `.env` in the `frontend/` directory with the following content:

```env
VITE_BACKEND_URL=http://127.0.0.1:8000
```

### 2. Backend .env Configuration

Make sure your Laravel `.env` file (in the root directory) has:

```env
FRONTEND_URL=http://localhost:3000
APP_URL=http://127.0.0.1:8000
```

### 3. Clear Laravel Cache

After updating the `.env` files, run these commands in your Laravel root directory:

```bash
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

### 4. Restart Development Servers

1. Stop both frontend and backend servers
2. Start Laravel backend: `php artisan serve` (or your preferred method)
3. Start Vite frontend: `npm run dev` (in the frontend directory)

### 5. Verify CORS Configuration

The CORS configuration has been updated to allow:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

### 6. How It Works

- **With Vite Proxy**: If you don't set `VITE_BACKEND_URL`, the frontend will use relative URLs (`/api`) which Vite will proxy to the backend
- **Direct Connection**: If you set `VITE_BACKEND_URL`, the frontend will connect directly to the backend URL

Both methods should work, but using the Vite proxy is recommended for development.

## Troubleshooting

If you still see CORS errors:

1. Check that both servers are running
2. Verify the URLs in `.env` files match your actual server addresses
3. Clear browser cache and cookies
4. Check browser console for specific error messages
5. Verify that `HandleCors` middleware is in the `$middleware` array in `app/Http/Kernel.php`

