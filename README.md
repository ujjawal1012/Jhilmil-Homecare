# Jhilmil Homecare Dashboard

A modern web application built with React.js for managing homecare services and patient information. This dashboard helps visualize and manage basic homecare services and patient data efficiently.

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your system (version 18 or higher recommended). You can check if you have Node.js installed by running:

```bash
node --version
npm --version
```

### Installation

1. **Clone the repository** 

2. **Install dependencies**

   Open your terminal in the project directory and run:

   ```bash
   npm install
   ```

   This will install all the required packages including React, React Router, Tailwind CSS, React Icons, and other dependencies.

3. **Start the development server**

   Once the installation is complete, start the development server:

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).


## ✨ Features Implemented

### 1. Dashboard Overview
- Clean and intuitive dashboard showing key statistics
- Patients Summary section with total, active, and inactive patient counts
- Services Summary section displaying total services, popular services, and recommended services
- Quick action cards for easy navigation to different sections

### 2. Patients Management
- **Patient List View**: Display all patients with their basic information (name, age, care type, status, next visit date)
- **Search Functionality**: Search patients by name in real-time
- **Filter Options**: 
  - Filter by status (Active/Inactive)
  - Filter by type of care (Elder Care, Post-Surgery, Physiotherapy, General Care)
- **Patient Details Modal**: Click on any patient card to view complete details including:
  - Full patient information
  - Assigned caregiver name
  - Notes and remarks

### 3. Services Section
- **Service Catalog**: Browse all available homecare services
- **Service Information**: Each service displays:
  - Service name and description
  - Duration/visit frequency
  - Cost range
  - Category (Popular/Recommended/All)
- **Category Filtering**: Switch between All, Popular, and Recommended services using tab buttons
- **Quick Booking**: "Book This Service" button on each service card

### 4. Booking System
- **Booking Form**: Comprehensive form to book a service with fields:
  - Patient name (required)
  - Service selection dropdown (required)
  - Preferred visit date (required, no past dates allowed)
  - Contact number (required, 10 digits validation)
  - Address (required)
- **Form Validation**: 
  - All required fields must be filled
  - Contact number must be exactly 10 digits
- **Success Notification**: Toast notification appears on the right side when booking is successful
- **Local Storage**: Bookings are saved in browser's localStorage for persistence

### 5. My Bookings
- View all your bookings in a card-based layout
- Each booking card shows:
  - Service name
  - Patient details
  - Visit date
  - Contact information
  - Address
  - Booking date
- **Cancel Booking**: Cancel any booking with a confirmation dialog


## 🎨 Design & Styling

- **Framework**: Tailwind CSS v4 for styling
- **Font**: Poppins (Google Fonts) for a modern, clean look
- **Icons**: React Icons library (Feather Icons, Font Awesome)
- **Responsive**: Mobile-first approach with breakpoints for different screen sizes


## 🔧 Technologies Used

- **React 19** - UI library
- **React Router DOM** - For navigation and routing
- **Tailwind CSS v4** - For styling
- **React Icons** - Icon library
- **Vite** - Build tool and dev server
- **LocalStorage** - For data persistence (bookings)

