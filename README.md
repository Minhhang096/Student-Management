# University Management System

A full-stack university management application with a Next.js frontend and C# ASP.NET Core backend.

## 🚀 Quick Start (Frontend Only - Mock Data)

No backend setup required! The frontend runs with mock data by default.

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

| Username | Password | Role |
|----------|----------|------|
| `admin` | `password123` | Admin |
| `department` | `password123` | Department Staff |
| `turing` | `password123` | Teacher (CS) |
| `johnson` | `password123` | Teacher (Math) |
| `alice` | `password123` | Student |
| `bob` | `password123` | Student |

---

## 📁 Project Structure

```
university-app/
├── app/                    # Next.js App Router pages
│   ├── (admin)/           # Admin panel routes
│   ├── (auth)/            # Login/Register pages
│   └── (portal)/          # Student/Teacher/Department portals
├── components/            # React components
│   ├── layouts/           # Layout components (Navbar, Sidebar)
│   ├── ui/                # UI components (shadcn/ui)
│   └── shared/            # Shared components
├── lib/                   # Utilities and API client
│   ├── api-client.ts      # API client with mock data fallback
│   ├── auth-context.tsx   # Authentication context
│   └── mock-api-data.ts   # Mock data for testing
├── backend/               # C# ASP.NET Core API
│   ├── UniversityAPI/     # API project
│   └── database/          # SQL scripts
└── hooks/                 # Custom React hooks
```

---

## 🖥️ Frontend

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui + Tailwind CSS
- **Animation**: Framer Motion
- **State**: React Context

### Running Frontend

```bash
npm run dev      # Development (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
```

### Environment Variables

Create `.env.local` for production:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Switching to Real Backend

Edit `lib/api-client.ts`:

```typescript
const USE_MOCK_DATA = false;  // Change from true to false
```

---

## ⚙️ Backend (Optional)

### Prerequisites

1. [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
2. [MySQL 8.0+](https://dev.mysql.com/downloads/)

### Database Setup

1. Start MySQL Server

2. Run the schema script:
```bash
mysql -u root -p < backend/database/schema.sql
```

3. Update connection string in `backend/UniversityAPI/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Port=3306;Database=university_db;User=root;Password=YOUR_PASSWORD;"
  }
}
```

### Running Backend

```bash
cd backend/UniversityAPI
dotnet restore
dotnet run
```

API runs at: `http://localhost:5000`

Swagger UI: `http://localhost:5000/swagger`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| GET | `/api/auth/me` | Get current user |
| GET/POST/PUT/DELETE | `/api/departments` | Departments CRUD |
| GET/POST/PUT/DELETE | `/api/classes` | Classes CRUD |
| GET/POST/PUT/DELETE | `/api/students` | Students CRUD |
| GET/POST/PUT/DELETE | `/api/teachers` | Teachers CRUD |
| GET/POST/PUT/DELETE | `/api/courses` | Courses CRUD |
| GET/POST/PUT/DELETE | `/api/sections` | Sections CRUD |
| GET/POST/PUT/DELETE | `/api/enrollments` | Enrollments CRUD |
| GET/POST | `/api/grades` | Grades management |
| GET | `/api/stats/dashboard` | Dashboard statistics |

---

## 🗄️ Database Schema

See [DATABASE_SCHEMA.md](backend/DATABASE_SCHEMA.md) for full documentation.

### Tables Overview

| Table | Description |
|-------|-------------|
| `departments` | Academic departments (CS, MATH, etc.) |
| `classes` | Student class groups by cohort year |
| `accounts` | User authentication and roles |
| `students` | Student records |
| `teachers` | Teacher/faculty records |
| `courses` | Course catalog |
| `sections` | Course sections per semester |
| `enrollments` | Student-section enrollments |
| `grades` | Student grades (midterm, final, GPA) |

### Grade Calculation

| Weight | Component |
|--------|-----------|
| 30% | Midterm |
| 50% | Final |
| 20% | Other |

---

## 👥 User Roles

| Role | Access |
|------|--------|
| **Admin** | Full system access, user management |
| **Department** | Manage courses, sections, students, enrollments |
| **Teacher** | View assigned sections, manage grades |
| **Student** | View courses, enrollments, grades |

---

## 🧪 Testing Without Backend

The frontend includes complete mock data:

- **5 Departments**: CS, MATH, PHYS, ENG, BIO
- **4 Classes**: CS2024A, CS2024B, MATH2024, PHYS2023
- **3 Students**: Alice, Bob, Charlie (with enrollments & grades)
- **3 Teachers**: Turing, Johnson, Hopper
- **5 Courses**: CS101, CS201, CS450, MATH201, ENG102
- **4 Sections**: Spring 2026 offerings

All CRUD operations work in mock mode (data persists in memory during session).

---

## 📝 Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

---

## 🛠️ Development

### Adding New Pages

1. Create page in `app/` directory following Next.js App Router conventions
2. Use existing layouts from `components/layouts/`
3. Use API client from `lib/api-client.ts`

### Adding New API Endpoints

1. Add types to `lib/api-client.ts`
2. Add mock data to `lib/mock-api-data.ts`
3. Add API methods with mock fallback

---

## 📄 License

MIT
