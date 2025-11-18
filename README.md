# PHP Starter - Fullstack Boilerplate 🚀

A modern, production-ready fullstack boilerplate with **Laravel 11** backend, **Vue.js 3** frontend, **PostgreSQL** database, featuring complete **Role-Based Access Control (RBAC)** system.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Deployment](#deployment)
- [License](#license)

## ✨ Features

### Backend (Laravel 11)
- ✅ **Authentication** - JWT-based authentication with Laravel Sanctum
- ✅ **RBAC System** - Complete Role & Permission management using Spatie Permission
- ✅ **RESTful API** - Clean, RESTful API architecture
- ✅ **Database Migrations** - Complete database schema with seeders
- ✅ **Middleware Protection** - Route protection based on permissions
- ✅ **PostgreSQL** - Modern, powerful database
- ✅ **PHP 8.3** - Latest PHP version with strict types

### Frontend (Vue.js 3)
- ✅ **Vue 3 Composition API** - Modern Vue.js development
- ✅ **Vuetify 3** - Material Design UI components
- ✅ **TailwindCSS** - Utility-first CSS framework
- ✅ **Pinia** - State management with Pinia stores
- ✅ **Vue Router** - Client-side routing with route guards
- ✅ **Axios** - HTTP client with interceptors
- ✅ **Vite** - Lightning-fast build tool
- ✅ **Responsive Design** - Mobile-friendly interface

### DevOps
- ✅ **Docker Compose** - Complete containerized development environment
- ✅ **Nginx** - Web server configuration
- ✅ **Hot Reload** - Both backend and frontend with live reload
- ✅ **Environment Variables** - Easy configuration management

## 🛠️ Tech Stack

### Backend
- **Framework**: Laravel 11 (PHP 8.3)
- **Database**: PostgreSQL 16
- **Authentication**: Laravel Sanctum (Token-based)
- **Permissions**: Spatie Laravel Permission
- **Server**: PHP-FPM, Nginx

### Frontend
- **Framework**: Vue.js 3.5 (Composition API)
- **UI Library**: Vuetify 3.7 (Material Design)
- **CSS Framework**: TailwindCSS 3.4
- **State Management**: Pinia 2.3
- **Routing**: Vue Router 4.5
- **HTTP Client**: Axios 1.7
- **Build Tool**: Vite 6.0

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Web Server**: Nginx (Alpine)
- **Database**: PostgreSQL 16 (Alpine)
- **Node**: Node.js 20 (Alpine)

## 🏗️ Architecture

```
php-starter/
├── backend/              # Laravel 11 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── UserController.php
│   │   │   │   ├── RoleController.php
│   │   │   │   └── PermissionController.php
│   │   │   └── Middleware/
│   │   │       └── CheckPermission.php
│   │   └── Models/
│   │       └── User.php
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   └── .env.example
│
├── frontend/             # Vue.js 3 SPA
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── views/        # Page components
│   │   │   ├── auth/     # Login, Register
│   │   │   ├── users/    # User management
│   │   │   ├── roles/    # Role management
│   │   │   └── layouts/  # Layout components
│   │   ├── stores/       # Pinia stores
│   │   ├── router/       # Vue Router
│   │   ├── plugins/      # Vuetify, Axios
│   │   └── assets/       # CSS, images
│   ├── package.json
│   └── vite.config.js
│
├── docker/               # Docker configurations
│   ├── nginx/
│   │   └── default.conf
│   └── php/
│       └── local.ini
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## 📦 Prerequisites

- **Docker** >= 20.10
- **Docker Compose** >= 2.0
- **Git**

That's it! No need to install PHP, Composer, Node.js, or PostgreSQL locally.

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd php-starter
```

### 2. Setup Environment

```bash
# Copy environment files
cp .env.example .env
cd backend && cp .env.example .env && cd ..
```

### 3. Start Docker Containers

```bash
docker-compose up -d
```

This will start:
- **PostgreSQL** on port 5432
- **Backend (Laravel)** on port 8000
- **Frontend (Vue)** on port 3000

### 4. Install Backend Dependencies

```bash
docker-compose exec backend composer install
docker-compose exec backend php artisan key:generate
```

### 5. Run Database Migrations & Seeders

```bash
docker-compose exec backend php artisan migrate:fresh --seed
```

This creates:
- Database tables (users, roles, permissions, etc.)
- 3 default roles: **admin**, **manager**, **user**
- Default users for each role
- Default permissions

### 6. Install Frontend Dependencies

```bash
docker-compose exec frontend npm install
```

### 7. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **PostgreSQL**: localhost:5432

## 👤 Default Users

| Email | Password | Role | Permissions |
|-------|----------|------|-------------|
| admin@example.com | password | Admin | All permissions |
| manager@example.com | password | Manager | User management only |
| user@example.com | password | User | Dashboard view only |

## 📖 Usage

### Login

1. Navigate to http://localhost:3000
2. You'll be redirected to the login page
3. Use one of the default credentials above
4. You'll be redirected to the dashboard

### User Management

Admins and Managers can:
- View all users
- Create new users
- Edit user information
- Assign roles to users
- Activate/deactivate users
- Delete users (except themselves)

### Role Management

Admins can:
- View all roles
- Create new roles
- Assign permissions to roles
- Edit role permissions
- Delete custom roles (cannot delete default roles)

### Permissions

The system includes these default permissions:
- `users.view`, `users.create`, `users.edit`, `users.delete`
- `roles.view`, `roles.create`, `roles.edit`, `roles.delete`
- `permissions.view`, `permissions.create`, `permissions.edit`, `permissions.delete`
- `dashboard.view`

## 🔧 Development

### Backend Development

```bash
# Access backend container
docker-compose exec backend sh

# Run migrations
php artisan migrate

# Create new migration
php artisan make:migration create_example_table

# Create new controller
php artisan make:controller Api/ExampleController

# Clear cache
php artisan cache:clear
php artisan config:clear
```

### Frontend Development

```bash
# Access frontend container
docker-compose exec frontend sh

# Install new package
npm install package-name

# Build for production
npm run build
```

### Database Management

```bash
# Access PostgreSQL
docker-compose exec postgres psql -U postgres -d php_starter

# Backup database
docker-compose exec postgres pg_dump -U postgres php_starter > backup.sql

# Restore database
docker-compose exec -T postgres psql -U postgres php_starter < backup.sql
```

## 🎨 Customization

### Adding New Permissions

1. Update `RoleAndPermissionSeeder.php`:

```php
$permissions = [
    'posts.view',
    'posts.create',
    'posts.edit',
    'posts.delete',
];
```

2. Run seeder:

```bash
docker-compose exec backend php artisan db:seed --class=RoleAndPermissionSeeder
```

### Creating Protected Routes

Backend (Laravel):
```php
Route::middleware(['auth:sanctum', 'permission:posts.view'])->group(function () {
    Route::get('/posts', [PostController::class, 'index']);
});
```

Frontend (Vue):
```javascript
{
  path: '/posts',
  component: PostList,
  meta: { requiresAuth: true, permission: 'posts.view' }
}
```

## 📡 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/register` | Register new user | No |
| POST | `/api/login` | Login user | No |
| POST | `/api/logout` | Logout user | Yes |
| GET | `/api/me` | Get current user | Yes |
| POST | `/api/refresh` | Refresh token | Yes |

### User Endpoints

| Method | Endpoint | Description | Permission |
|--------|----------|-------------|------------|
| GET | `/api/users` | List all users | users.view |
| POST | `/api/users` | Create user | users.create |
| GET | `/api/users/{id}` | Get user | users.view |
| PUT | `/api/users/{id}` | Update user | users.edit |
| DELETE | `/api/users/{id}` | Delete user | users.delete |

### Role Endpoints

| Method | Endpoint | Description | Permission |
|--------|----------|-------------|------------|
| GET | `/api/roles` | List all roles | roles.view |
| POST | `/api/roles` | Create role | roles.create |
| GET | `/api/roles/{id}` | Get role | roles.view |
| PUT | `/api/roles/{id}` | Update role | roles.edit |
| DELETE | `/api/roles/{id}` | Delete role | roles.delete |

### Permission Endpoints

| Method | Endpoint | Description | Permission |
|--------|----------|-------------|------------|
| GET | `/api/permissions` | List permissions | permissions.view |
| POST | `/api/permissions` | Create permission | permissions.create |
| PUT | `/api/permissions/{id}` | Update permission | permissions.edit |
| DELETE | `/api/permissions/{id}` | Delete permission | permissions.delete |

## 🚢 Deployment

### Production Build

1. Update environment variables in `.env` files
2. Build frontend:

```bash
docker-compose exec frontend npm run build
```

3. Configure Nginx to serve built files
4. Set `APP_ENV=production` in backend `.env`
5. Run migrations:

```bash
docker-compose exec backend php artisan migrate --force
```

## 🐛 Troubleshooting

### Port Already in Use

If ports 3000, 5432, or 8000 are in use:

Edit `.env`:
```
FRONTEND_PORT=3001
DB_PORT=5433
NGINX_PORT=8001
```

### Database Connection Issues

```bash
# Restart PostgreSQL container
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

### Permission Denied

```bash
# Fix backend permissions
docker-compose exec backend chmod -R 775 storage bootstrap/cache
docker-compose exec backend chown -R www-data:www-data storage bootstrap/cache
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-sourced software licensed under the [MIT license](LICENSE).

## 🙏 Acknowledgments

- [Laravel](https://laravel.com)
- [Vue.js](https://vuejs.org)
- [Vuetify](https://vuetifyjs.com)
- [TailwindCSS](https://tailwindcss.com)
- [Spatie Laravel Permission](https://spatie.be/docs/laravel-permission)
- [Laravel Sanctum](https://laravel.com/docs/sanctum)

---

**Made with ❤️ for the PHP & Vue.js community**
