# LawFirmPro - Law Firm Management System

A comprehensive law firm management system built with Spring Boot, Angular, and MySQL to streamline administrative tasks, client management, and case organization.

## Features

### Authentication & Authorization
- Role-based authentication (Admin, Staff, Paralegal)
- JWT token-based security
- Secure login/logout functionality

### Client Management
- Add, edit, and delete clients
- Search clients by name
- View client details and associated cases
- Role-based access control

### Case Management
- Create and manage legal cases
- Assign cases to staff members
- Track case status (Open, In Progress, Closed, Pending)
- Filter cases by status and client

### Dashboard
- Key metrics overview (total clients, cases, staff)
- Recent case activities
- Quick navigation to management modules
- User profile management

## Technology Stack

### Backend
- **Spring Boot 3.1.0** - Main framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **JWT** - Token-based authentication
- **Maven** - Dependency management

### Frontend
- **Angular 17** - Frontend framework
- **TypeScript** - Programming language
- **RxJS** - Reactive programming
- **Angular Material** - UI components
- **CSS3** - Styling

## Project Structure

```
LawFirmPro/
├── backend/
│   ├── src/main/java/com/lawfirm/
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # Data repositories
│   │   ├── service/         # Business logic
│   │   ├── controller/      # REST controllers
│   │   ├── config/          # Security & JWT configuration
│   │   └── dto/             # Data transfer objects
│   └── pom.xml
└── frontend/
    └── lawfirm-frontend/
        └── src/app/
            ├── components/  # Angular components
            ├── services/    # HTTP services
            └── models/      # TypeScript interfaces
```

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.6+

### Database Setup
1. Create MySQL database:
```sql
CREATE DATABASE lawfirm_db;
```

2. Update database credentials in `backend/src/main/resources/application.properties`

### Backend Setup
1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies and run:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to frontend directory:
```bash
cd frontend/lawfirm-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
ng serve
```

The frontend will start on `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Clients
- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create client
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client
- `GET /api/clients/search?name={name}` - Search clients

### Cases
- `GET /api/cases` - Get all cases
- `POST /api/cases` - Create case
- `PUT /api/cases/{id}` - Update case
- `DELETE /api/cases/{id}` - Delete case
- `PUT /api/cases/{id}/assign/{staffId}` - Assign case to staff

### Dashboard
- `GET /api/dashboard/metrics` - Get dashboard metrics
- `GET /api/dashboard/recent-cases` - Get recent cases

## Default Users
After running the application, you can create users through the registration endpoint or add them directly to the database.

## Security Features
- JWT token authentication
- Role-based access control
- Password encryption with BCrypt
- CORS configuration for frontend integration
- Protected API endpoints

## Future Enhancements
- Document management
- Calendar integration
- Billing and invoicing
- Email notifications
- Advanced reporting
- Mobile application

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
This project is licensed under the MIT License.