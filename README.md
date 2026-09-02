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

# How to Run

## Requirements

Make sure you have installed:

- JDK 25
- Maven
- Apache Tomcat 11
- PostgreSQL
- Node.js and npm
---

## 1. Configure PostgreSQL

Create a database:

```text
The-Cinnabon-Theater
```

The application expects:

```text
Host: localhost
Port: 5432
Database: The-Cinnabon-Theater
Username: admin
Password: admin
```

---

## 2. Build the Backend

From the project root:

```cmd
mvn clean package
```

The WAR file will be generated in:

```text
target/The-Cinnabon-Theater-1.0-SNAPSHOT.war
```

---

## 3. Deploy to Tomcat

Copy the generated WAR file:

```text
target/The-Cinnabon-Theater-1.0-SNAPSHOT.war
```

to Tomcat's `webapps` directory and rename it to:

```text
ROOT.war
```

For example:

```text
C:\Program Files\Apache Software Foundation\Tomcat 11.0\webapps\ROOT.war
```

> Make sure there is no existing `ROOT` application in the `webapps` directory, or replace it with the project WAR.

This deploys the application using the **root context path `/`**, so the backend is available directly at:

```text
http://localhost:8081/
```
Make sure Tomcat is configured to use port **8081**.

---

## 4. Start Tomcat

Open:

```text
C:\Program Files\Apache Software Foundation\Tomcat 11.0\bin
```

and run:

```cmd
startup.bat
```

Check the Tomcat logs and make sure they show:

```text
JVM Version: 25.0.2
```

The backend should be available at:

```text
http://localhost:8081
```

---

## 5. Start the Frontend

Open a new terminal:

```cmd
cd frontend
npm install
npm start
```

The frontend should be available at:

```text
http://localhost:3000
```

## Author

**Karol Kwapiński**
