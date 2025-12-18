# HR Management System

This repository contains a simple Human Resource Management System designed as a final exam project.  The system follows a layered architecture (controllers, services and repositories) and demonstrates the use of a classical Model–View–Controller (MVC) pattern.  The backend is built with **Spring Boot** and persists data using **Spring Data JPA** backed by a **PostgreSQL** database (in Docker or on your local machine).  The frontend is a collection of lightweight **HTML/CSS/JavaScript** pages that consume the REST API.

## Features

* **Employee management** – Create, read, update and delete employees.  Employees belong to departments and can optionally report to a manager.
* **Department management** – Manage departments, including assigning an admin to a department.
* **Attendance tracking** – Record daily attendance with check-in/out times and status.
* **Payroll** – Keep track of payroll entries including pay date, amount, payment method and status.
* **Leave requests** – Submit leave requests and track their approval status.
* **Admin management** – Create and manage administrators.
* **Data initialization** – On startup the application populates the database with sample data.
* **Cross-origin support** – Controllers are configured with `@CrossOrigin` to allow requests from any origin, enabling the frontend to run in a separate domain or port.
* **Dockerized** – Both backend and frontend can be built and run using Docker and Docker Compose.

## Getting Started

### Prerequisites

* Java 17
* Maven 3.9+
* PostgreSQL 14+ if running the backend outside Docker (otherwise it will be provisioned via Docker Compose)
* Docker & Docker Compose (optional, for containerised setup)

### Running the Backend with a Local PostgreSQL Database

1. Navigate to the `backend` directory:

   ```bash
   cd backend
   ```

2. Make sure you have a PostgreSQL database running on your machine.  Create a database named `hrdb` and a user/password (`postgres`/`postgres` is used by default).  Update the `SPRING_DATASOURCE_*` variables in `src/main/resources/application.properties` if your credentials differ.

3. Build and run the application using Maven:

   ```bash
   mvn spring-boot:run
   ```

The backend will start on **http://localhost:8080** and connect to your PostgreSQL instance.  If the database or credentials are misconfigured you will see an error at startup.

### Running the Frontend (React)

The repository now includes a React front‑end located in `react-frontend`.  To start it locally you need Node.js and NPM:

```bash
cd react-frontend
npm install
npm start
```

This will launch the development server on **http://localhost:3000** (by default) and proxy API requests to **http://localhost:8080**.  You can configure the API base URL using the `REACT_APP_API_URL` environment variable.

To build a production bundle, run `npm run build`.  The provided Dockerfile shows how to build and serve the compiled bundle with nginx.

### Docker Compose

To run both components together in containers with a PostgreSQL instance:

```bash
docker compose up --build
```

This command builds images for the backend and frontend using the provided Dockerfiles and starts them in a shared network.  The backend will be exposed on port `8080` and the frontend on `3000`.

## Design Pattern

The project employs a **layered architecture** with clear separation of concerns:

* **Controllers** – Handle HTTP requests and map them to the appropriate service methods.  They expose a RESTful API using Spring MVC annotations and enable cross‑origin requests.
* **Services** – Encapsulate business logic and mediate between controllers and repositories.  Services handle entity relationships and enforce clean code practices.
* **Repositories** – Provide CRUD access to the database using Spring Data JPA.  Repositories are defined for each aggregate root (Admin, Department, Employee, Attendance, Payroll and LeaveRequest).

This separation follows the **MVC pattern** wherein controllers function as the interface between the model (entities and services) and the view (frontend).  The frontend consumes the RESTful API and represents the view layer.

## Testing Plan

The application can be tested manually through the provided frontend or with tools such as Postman or curl.  Each entity exposes endpoints for standard CRUD operations.  For example, you can test the employees API with:

```
GET    /api/employees           # list all employees
GET    /api/employees/{id}      # retrieve a single employee
POST   /api/employees           # create a new employee
PUT    /api/employees/{id}      # update an existing employee
DELETE /api/employees/{id}      # delete an employee
```

Automated tests can be added under `src/test/java` using Spring Boot Test, but due to time constraints they are not included here.

## Version Control and Clean Code Practices

The project is structured as a Maven project with a clear package hierarchy.  The code follows conventions inspired by Google's Java Style guide—classes are short and cohesive, methods do one thing, and meaningful names are used throughout.  The version control system used is **Git**.  Each file in the repository is tracked and can be committed, branched and merged following standard Git workflows.

## Future Enhancements

While functional, this project serves primarily as a learning exercise.  Ideas for future improvement include:

* Implement authentication and authorisation using Spring Security.
* Replace the in‑memory H2 database with a persistent one such as PostgreSQL.
* Add pagination and search to list endpoints.
* Expand the frontend into a single‑page application (SPA) using a framework like React or Vue.js.
* Write comprehensive unit and integration tests.