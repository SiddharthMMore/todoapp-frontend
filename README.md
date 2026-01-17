# TaskFlow - Modern Task Management Frontend

A beautiful, feature-rich React frontend for the TaskFlow task management application.

## Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Protected routes
- Automatic session management

### 📋 Task Management
- Create, read, update, and delete tasks
- Rich task details with status tracking
- Image attachments for tasks
- Status management (Pending, In Progress, Completed)

### 🔍 Search & Filtering
- Real-time search by title/description
- Filter by task status
- Sort by date created, title, or status
- Ascending/descending order options

### 📄 Pagination
- Paginated task listing
- Page navigation controls
- Items per page information

### 🎨 Modern UI/UX
- Dark theme with glass morphism effects
- Responsive design for all devices
- Smooth animations and transitions
- Toast notifications for feedback
- Loading states and skeletons
- Error boundary for graceful error handling

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Styling
- **React Hook Form** - Form handling
- **Yup** - Form validation
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Lucide React** - Icons
- **date-fns** - Date formatting

## Project Structure

```
src/
├── api/                 # API service functions
│   ├── axios.js         # Axios instance with interceptors
│   ├── auth.js          # Authentication API calls
│   └── tasks.js         # Task CRUD API calls
├── components/          # Reusable UI components
│   ├── ConfirmDialog.jsx
│   ├── EmptyState.jsx
│   ├── ErrorBoundary.jsx
│   ├── FileUpload.jsx
│   ├── Layout.jsx
│   ├── LoadingState.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── ProtectedRoute.jsx
│   ├── SearchFilters.jsx
│   └── TaskCard.jsx
├── contexts/            # React context providers
│   └── AuthContext.jsx
├── hooks/               # Custom React hooks
│   └── useTasks.js
├── pages/               # Page components
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── TaskDetails.jsx
│   └── TaskForm.jsx
├── utils/               # Utility functions
│   ├── constants.js
│   └── helpers.js
├── App.jsx              # Main app component with routes
├── main.jsx             # App entry point
└── index.css            # Global styles with Tailwind
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone the repository and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Configure the API URL in `.env`:
   ```
   VITE_API_URL=/api
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Production Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## API Integration

The frontend expects a backend API with the following endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Tasks
- `GET /api/tasks` - List tasks (with pagination, search, filter, sort)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/upload` - Upload task image
- `DELETE /api/tasks/:id/image` - Delete task image

### Query Parameters for GET /api/tasks
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for title/description
- `status` - Filter by status (pending, in-progress, completed)
- `sortBy` - Sort field (createdAt, title, status)
- `sortOrder` - Sort direction (asc, desc)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `/api` |

## Deployment

### Vercel
```bash
npm run build
# Deploy the `dist` folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the `dist` folder to Netlify
```

### Docker
```dockerfile
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT License - see [LICENSE](LICENSE) for details.
# todoapp-frontend
