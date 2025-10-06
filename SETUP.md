# AI Flow Designer - Setup Instructions

A modern Rails 7.2 application for creating AI workflow diagrams with Drawflow integration.

## Features

- ✅ Rails 7.2 with PostgreSQL database
- ✅ Tailwind CSS 4 with class-based dark mode
- ✅ Hotwire (Turbo + Stimulus) for reactive interfaces  
- ✅ Flowbite UI components
- ✅ Rails authentication with role-based access (admin/user)
- ✅ Drawflow integration for visual diagram creation
- ✅ Docker & DevContainer support
- ✅ Rate limiting with Rack::Attack
- ✅ Redis for caching and session storage

## Quick Start with Docker

1. **Clone and start services:**
   ```bash
   docker-compose up -d
   ```

2. **Set up the database:**
   ```bash
   docker-compose exec web rails db:create db:migrate db:seed
   ```

3. **Access the application:**
   - Visit: http://localhost:3000
   - Admin login: `admin@aiflow.com` / `password`
   - User login: `user@aiflow.com` / `password`

## Local Development Setup

1. **Prerequisites:**
   - Ruby 3.2.2
   - PostgreSQL 16+
   - Redis 7+
   - Node.js (for asset processing)

2. **Install dependencies:**
   ```bash
   bundle install
   ```

3. **Configure database:**
   ```bash
   # Update config/database.yml with your PostgreSQL credentials
   # Default expects: postgres/password@localhost:5432
   ```

4. **Set up database:**
   ```bash
   rails db:create db:migrate db:seed
   ```

5. **Start the application:**
   ```bash
   rails server
   ```

## VS Code DevContainer

1. **Open in DevContainer:**
   - Open the project in VS Code
   - Click "Reopen in Container" when prompted
   - Or use Command Palette: "Dev Containers: Reopen in Container"

2. **The DevContainer includes:**
   - Ruby 3.2.2
   - PostgreSQL 16 
   - Redis 7
   - Pre-configured VS Code extensions

## Application Architecture

### Authentication System
- Custom Rails authentication using `has_secure_password`
- Session-based authentication
- Role-based access control (admin/user)
- Rate limiting on login attempts

### User Roles
- **Admin**: Can create and manage AI flow diagrams
- **User**: Limited access (redirected to root)

### AI Flow Diagram Features
- Visual drag-and-drop diagram editor using Drawflow
- Node types: Input, Process, Decision, Output
- Real-time auto-save functionality
- Export diagrams as JSON
- Responsive design with dark mode support

### Technical Stack
- **Backend**: Rails 7.2, PostgreSQL, Redis
- **Frontend**: Tailwind CSS 4, Hotwire, Stimulus
- **UI Components**: Flowbite
- **Diagram Engine**: Drawflow
- **Security**: Rack::Attack rate limiting
- **Deployment**: Docker ready

## Default Accounts

After running `rails db:seed`, you can log in with:

- **Admin User**
  - Email: `admin@aiflow.com`
  - Password: `password`
  - Can create and manage diagrams

- **Regular User** 
  - Email: `user@aiflow.com`
  - Password: `password`
  - Limited access

## Development Commands

```bash
# Database operations
rails db:reset                 # Reset and reseed database
rails db:migrate               # Run migrations
rails db:rollback              # Rollback last migration

# Testing
rails test                     # Run tests

# Server
rails server                   # Start development server

# Console
rails console                  # Rails console

# Code quality
bundle exec rubocop            # Ruby linter
bundle exec brakeman          # Security scanner
```

## Environment Variables

For production deployment, configure these environment variables:

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database
DATABASE_HOST=db

# Redis
REDIS_URL=redis://redis:6379/1

# Rails
RAILS_ENV=production
RAILS_MASTER_KEY=your_master_key_here
SECRET_KEY_BASE=your_secret_key_here
```

## Docker Services

The `docker-compose.yml` includes:

- **web**: Rails application server
- **db**: PostgreSQL 16 database
- **redis**: Redis 7 for caching/sessions

## Project Structure

```
├── app/
│   ├── controllers/          # Application controllers
│   ├── models/              # User, Diagram models
│   ├── views/               # ERB templates with Tailwind
│   ├── javascript/          # Stimulus controllers
│   └── assets/stylesheets/  # CSS with Tailwind imports
├── config/
│   ├── routes.rb            # Application routes
│   ├── database.yml         # Database configuration
│   └── initializers/        # App configuration
├── db/
│   ├── migrate/             # Database migrations
│   └── seeds.rb             # Seed data
├── docker-compose.yml       # Docker services
├── .devcontainer/           # VS Code DevContainer config
└── Dockerfile              # Application container
```

## Next Steps

1. **Create your first diagram**: Log in as admin and click "New Diagram"
2. **Customize the UI**: Modify Tailwind classes in views
3. **Add AI integrations**: Extend the diagram nodes with API calls
4. **Deploy**: Use the provided Docker setup for production

Enjoy building AI workflows! 🚀