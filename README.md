# AI Flow Designer

A modern, interactive visual flow diagram designer for creating and managing AI workflow diagrams. Built with Rails 7.2, Hotwire, and Stimulus for a smooth, real-time editing experience.

![Rails](https://img.shields.io/badge/Rails-7.2-red.svg)
![Ruby](https://img.shields.io/badge/Ruby-3.3+-red.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-blue.svg)

## Features

- **Interactive Node-Based Editor**: Visual drag-and-drop interface using Drawflow library
- **Real-time Auto-Save**: Changes automatically saved after 2 seconds of inactivity
- **Multiple Node Types**: Input, Process, Output, and Decision nodes with color-coded visualization
- **User Authentication**: Secure session-based authentication with role management
- **Dark Mode Support**: Toggle between light and dark themes
- **Responsive Design**: Built with TailwindCSS for mobile and desktop
- **Docker Support**: Full containerized development environment

## Tech Stack

### Backend
- **Ruby on Rails 7.2**: Modern web framework with Hotwire
- **PostgreSQL**: Robust relational database
- **Redis**: Caching and background job processing
- **BCrypt**: Secure password hashing

### Frontend
- **Hotwire/Turbo**: SPA-like interactions without page refreshes
- **Stimulus**: Progressive JavaScript framework
- **TailwindCSS**: Utility-first CSS framework
- **Drawflow**: Visual node-based diagram editing library
- **Importmap**: ES modules without bundling

## Getting Started

### Prerequisites

- Ruby 3.3 or higher
- PostgreSQL 14+
- Redis 6+
- Node.js (for asset compilation)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/skchakri/ai_flow.git
cd ai_flow
```

2. Install dependencies:
```bash
bundle install
```

3. Setup database:
```bash
rails db:create db:migrate db:seed
```

4. Start the server:
```bash
rails server
```

Visit `http://localhost:3000` to access the application.

### Docker Setup

Alternatively, use Docker for a complete development environment:

```bash
docker-compose up
```

This will start PostgreSQL, Redis, and the Rails application.

## Usage

### Creating Diagrams

1. Sign up or log in to your account
2. Navigate to the dashboard
3. Click "New Diagram" to create a flow diagram
4. Use the node-based editor to:
   - Add different node types (Input, Process, Output, Decision)
   - Connect nodes to create workflow logic
   - Auto-save preserves your changes automatically

### Node Types

- **Input Nodes** (Blue): Entry points for data or processes
- **Process Nodes** (Green): Processing steps or operations
- **Output Nodes** (Purple): Final outputs or results
- **Decision Nodes** (Yellow): Conditional logic branches

## Development

### Database Commands

```bash
rails db:create db:migrate db:seed    # Setup database
rails db:reset                       # Reset and reseed database
rails db:migrate                     # Run pending migrations
rails db:rollback                    # Rollback last migration
```

### Testing

```bash
rails test                          # Run all tests
```

### Code Quality

```bash
bundle exec rubocop                 # Run Ruby linter
bundle exec brakeman               # Security vulnerability scanner
```

## Project Structure

```
ai_flow/
├── app/
│   ├── controllers/      # Request handlers
│   ├── models/          # Data models (User, Diagram)
│   ├── views/           # HTML templates
│   └── javascript/      # Stimulus controllers
├── config/              # Application configuration
├── db/                  # Database migrations and schema
├── public/              # Static assets
└── docker-compose.yml   # Docker configuration
```

## Authentication & Authorization

- Session-based authentication
- Two user roles: `user` (default) and `admin`
- Users can only access and edit their own diagrams
- Admin role for future administrative features

## Database Schema

### Users
- Email-based authentication
- Password encryption with BCrypt
- Role management (user/admin)
- Avatar support via Active Storage

### Diagrams
- Belongs to user
- Stores flow data as JSON
- Title and metadata

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Security

- Rate limiting via rack-attack
- Security vulnerability scanning with Brakeman
- Secure password hashing with BCrypt
- CSRF protection enabled

## License

This project is available as open source.

## Support

For issues, questions, or contributions, please open an issue on GitHub.
