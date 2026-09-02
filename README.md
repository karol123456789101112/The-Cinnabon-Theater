# The Cinnabon Theater

A web-based cinema management and ticket reservation system developed as a university project.

The application allows users to browse movies and screenings, make reservations, purchase tickets, manage their profiles, and handle tickets. It also provides administrative functionality for managing movies, screenings, users, and permissions.

---

## Features

### User Functionality

- User registration with reCAPTCHA and email verification
- User login with JWT authentication
- User profile management
- Browsing available movies and movie screenings
- Movie screening reservations
- Ticket purchasing
- Viewing purchased tickets
- Downloading ticket receipts
- Multi-language support

### Administrator Functionality

- Managing users
- Managing user roles and permissions
- Adding, editing, and deleting movies
- Adding and editing movie screenings
- Managing movie genres
- Viewing and managing reservations and tickets

---

## Technologies

| Technology | Purpose |
|---|---|
| **Java** | Backend development |
| **Spring** | Backend framework |
| **React** | Frontend development |
| **PostgreSQL** | Database |
| **JavaScript** | Frontend development |

---

## Authentication & Security

The application uses **JWT-based authentication** and **Spring Security** to secure application resources.

The registration process includes:

- reCAPTCHA verification
- Email verification
- User account creation

Different user roles are supported through **role-based access control (RBAC)**.

---

## Project Structure

The application follows a **layered architecture** with separate components responsible for:

- **Controllers** – handle HTTP requests
- **Services** – contain business logic
- **Repositories** – handle database operations
- **Entities** – represent database entities
- **Security** – authentication and authorization
- **Configuration** – application configuration

The frontend was implemented using **React** and communicates with the backend application.

---

## Internationalization

The application supports multiple languages through an internationalization mechanism, allowing users to switch between available language versions of the interface.

## Author

**Karol Kwapiński**
