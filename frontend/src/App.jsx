import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Search,
  Ticket,
  History,
  Heart,
  User,
  PlusCircle,
  Calendar,
  Tag,
  BarChart3,
  Users,
  ShieldCheck,
  FolderKanban
} from 'lucide-react'

import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'

// Public Pages
import HomePage from './pages/public/HomePage'
import ExploreEventsPage from './pages/public/ExploreEventsPage'
import EventDetailsPage from './pages/public/EventDetailsPage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'

// Customer Pages
import CustomerOverview from './pages/customer/CustomerOverview'
import MyBookings from './pages/customer/MyBookings'
import FavouriteEvents from './pages/customer/FavouriteEvents'
import ProfilePage from './pages/customer/ProfilePage'

// Organizer Pages
import OrganizerOverview from './pages/organizer/OrganizerOverview'
import EventFormPage from './pages/organizer/EventFormPage'
import ManageEvents from './pages/organizer/ManageEvents'
import ManageTickets from './pages/organizer/ManageTickets'
import OrganizerBookings from './pages/organizer/OrganizerBookings'
import RevenueOverview from './pages/organizer/RevenueOverview'

// Admin Pages
import AdminOverview from './pages/admin/AdminOverview'
import ManageUsers from './pages/admin/ManageUsers'
import AdminEvents from './pages/admin/AdminEvents'
import ManageCategories from './pages/admin/ManageCategories'
import AdminBookings from './pages/admin/AdminBookings'
import ReportsPage from './pages/admin/ReportsPage'

const customerNav = [
  { to: '/customer', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/customer/browse', label: 'Browse Events', icon: Search },
  { to: '/customer/bookings', label: 'My Bookings', icon: Ticket },
  { to: '/customer/history', label: 'Booking History', icon: History },
  { to: '/customer/favourites', label: 'Favourite Events', icon: Heart },
  { to: '/customer/profile', label: 'My Profile', icon: User }
]

const organizerNav = [
  { to: '/organizer', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/organizer/create', label: 'Create Event', icon: PlusCircle },
  { to: '/organizer/events', label: 'Manage Events', icon: Calendar },
  { to: '/organizer/tickets', label: 'Ticket Types', icon: Tag },
  { to: '/organizer/bookings', label: 'Bookings', icon: Ticket },
  { to: '/organizer/revenue', label: 'Revenue Overview', icon: BarChart3 },
  { to: '/organizer/profile', label: 'Profile', icon: User }
]

const adminNav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Manage Users', icon: Users },
  { to: '/admin/organizers', label: 'Manage Organizers', icon: ShieldCheck },
  { to: '/admin/events', label: 'Manage Events', icon: Calendar },
  { to: '/admin/categories', label: 'Categories', icon: FolderKanban },
  { to: '/admin/bookings', label: 'All Bookings', icon: Ticket },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 }
]

export default function App() {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<ExploreEventsPage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Customer Dashboard */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <DashboardLayout title="Customer Portal" navItems={customerNav} />
          </ProtectedRoute>
        }
      >
        <Route index element={<CustomerOverview />} />
        <Route path="browse" element={<ExploreEventsPage detailsBasePath="/customer/events" compact />} />
        <Route path="events/:id" element={<EventDetailsPage inDashboard />} />
        <Route path="bookings" element={<MyBookings mode="active" />} />
        <Route path="history" element={<MyBookings mode="all" />} />
        <Route path="favourites" element={<FavouriteEvents />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Organizer Dashboard */}
      <Route
        path="/organizer"
        element={
          <ProtectedRoute allowedRoles={['organizer']}>
            <DashboardLayout title="Organizer Studio" navItems={organizerNav} />
          </ProtectedRoute>
        }
      >
        <Route index element={<OrganizerOverview />} />
        <Route path="create" element={<EventFormPage />} />
        <Route path="edit/:id" element={<EventFormPage />} />
        <Route path="events" element={<ManageEvents />} />
        <Route path="tickets" element={<ManageTickets />} />
        <Route path="bookings" element={<OrganizerBookings />} />
        <Route path="revenue" element={<RevenueOverview />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout title="Admin Console" navItems={adminNav} />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<ManageUsers roleFilter="customer" />} />
        <Route path="organizers" element={<ManageUsers roleFilter="organizer" />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="categories" element={<ManageCategories />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
