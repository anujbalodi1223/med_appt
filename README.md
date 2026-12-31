# Medical Appointment Booking

**Project name:** Medical Appointment Booking

The app is called StayHealthy. It lets patients find doctors by speciality, book and cancel appointments, request an instant consultation, review doctors, and view a sample medical report.

Built on the Visual Studio "React and ASP.NET Core" template: `StayHealthy.Server` (Web API) and `stayhealthy.client` (React + Vite). Running the server also starts the React dev server.

## Features

- Sign up, login and logout with hashed passwords and JWT
- Doctor search by speciality, name or city
- Appointment booking (name, phone number, date, time) and cancellation
- Instant consultation (name and phone number only)
- Appointment notification shown on every page
- One review per appointment; the button is disabled after submission
- Profile card with an edit form
- Patient report as a PDF to view or download

## Tech

- ASP.NET Core Web API (.NET 8), Entity Framework Core, SQL Server LocalDB
- JWT authentication, Swagger
- React, React Router, Vite

## Setup instructions

You need the .NET 8 SDK, SQL Server LocalDB (installed with Visual Studio 2022) and Node.js 20.19 or later.

```bash
git clone https://github.com/anujbalodi1223/med_appt.git
cd med_appt
dotnet run --project src/StayHealthy.Server
```

Or open `StayHealthy.sln` in Visual Studio, set `StayHealthy.Server` as the startup project and press F5.

- App: http://localhost:5173
- Swagger: http://localhost:5005/swagger

The first run installs the npm packages and creates the `StayHealthyDb` database with demo doctors.

### Production build of the React app

```bash
cd src/stayhealthy.client
npm install
npm run build
```

This creates the `build` folder inside `src/StayHealthy.Server`, and the server serves it.

### Docker

The Docker image serves the API and the React app together and uses SQLite, so it needs no database server. Set a secret key of at least 32 characters:

```bash
docker build -t stayhealthy .
docker run -p 10000:10000 -e Jwt__Key=<your-secret-key> stayhealthy
```

## API

| Method | URL | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET, PUT | `/api/auth/user` | Read or update the profile |
| GET | `/api/doctors` | List doctors |
| GET, POST | `/api/appointments` | List or book appointments |
| DELETE | `/api/appointments/{id}` | Cancel an appointment |
| POST | `/api/appointments/{id}/review` | Review an appointment |

The doctors and the patient report are made-up demo data.
