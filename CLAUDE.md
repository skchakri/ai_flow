# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

- use stimulus and Hotwire in all the places

## Project Architecture

This is a Rails 7.2 AI flow diagram designer application. Users can create, manage, and visualize AI workflow diagrams using an interactive node-based editor.

### Core Functionality
- **Diagram Management**: Users can create, edit, view, and delete flow diagrams
- **Interactive Editor**: Node-based visual editor using Drawflow library with auto-save functionality
- **User Management**: Authentication system with user registration and role-based access
- **Responsive Design**: Built with TailwindCSS and dark mode support

### Key Models
- `User`: authentication with bcrypt, has roles (user/admin), supports avatar uploads via Active Storage
- `Diagram`: belongs to user, stores title and JSON data for flow diagrams

### Frontend Architecture
- **Drawflow Integration**: JavaScript library for node-based flow diagram editing
- **Stimulus Controllers**: 
  - `drawflow_controller.js`: Main diagram editor with node types (input, process, output, decision)
  - `theme_controller.js`: Dark/light mode switching
- **Auto-save**: Diagrams automatically save changes after 2 seconds of inactivity
- **Node Types**: Input nodes (blue), Process nodes (green), Output nodes (purple), Decision nodes (yellow)

## Development Commands

### Database
```bash
rails db:create db:migrate db:seed    # Setup database
rails db:reset                       # Reset and reseed database
rails db:migrate                     # Run pending migrations
rails db:rollback                    # Rollback last migration
```

### Server
```bash
rails server                         # Start development server on port 3000
docker-compose up                    # Start with Docker (PostgreSQL + Redis + Rails)
```

### Testing
```bash
rails test                          # Run all tests
```

### Code Quality (Available via Gemfile)
```bash
bundle exec rubocop                 # Run Ruby linter (rubocop-rails-omakase)
bundle exec brakeman               # Security vulnerability scanner
```

## Frontend Technology

- **Hotwire/Turbo**: For SPA-like interactions without page refreshes
- **Stimulus**: JavaScript framework for progressive enhancement
- **TailwindCSS**: Utility-first CSS framework for styling
- **Drawflow**: Third-party JavaScript library for visual node-based diagram editing
- **Importmap**: ES modules without bundling

## Routing Structure

**Authentication:**
- `GET /` → Login page (root)
- `GET /login` → Login form
- `POST /login` → Process login
- `GET|DELETE /logout` → Logout
- `GET /signup` → User registration
- `POST /signup` → Process registration

**Application:**
- `GET /dashboard` → User dashboard showing diagrams
- `resources :diagrams` → Full CRUD for diagram management
- `resources :users, except: [:index, :show, :edit, :update, :destroy]` → Limited user management

## Database Schema

### Core Tables
- `users`: id, email, password_digest, role (enum: user/admin), name, timestamps
- `diagrams`: id, title, data (text/JSON), user_id (foreign key), timestamps

### File Storage
- `active_storage_*`: File attachments for user avatars via Active Storage

## Important Implementation Notes

### Authentication & Authorization
- Authentication helper methods in `ApplicationController`: `current_user`, `logged_in?`, `require_user`, `require_admin`
- Session-based authentication stored in `session[:user_id]`
- Role checking: `current_user&.admin?` for admin access
- User roles: `:user` (default) and `:admin`

### Diagram Data Management  
- Diagrams store flow data as JSON text in the `data` column
- Drawflow editor exports/imports this JSON format for persistence
- Auto-save functionality prevents data loss during editing
- Each user owns their diagrams (user_id foreign key relationship)

### Development Infrastructure
- **Docker Support**: Full docker-compose setup with PostgreSQL, Redis, and Rails
- **Database**: PostgreSQL with connection pooling, supports both local and Docker deployment
- **Security**: Rate limiting via rack-attack, brakeman for vulnerability scanning
- **Assets**: Image processing for file uploads, importmap for JavaScript modules

# important-instruction-reminders
Do what has been asked; nothing more, nothing less.
NEVER create files unless they're absolutely necessary for achieving your goal.
ALWAYS prefer editing an existing file to creating a new one.
NEVER proactively create documentation files (*.md) or README files. Only create documentation files if explicitly requested by the User.
- use stimulus and Hotwire in all the places