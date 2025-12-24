# AI Usage Documentation

## Overview

This document describes how AI (GitHub Copilot) was used during the development of the IoT Frontend Admin Dashboard project.  
The project was initially scaffolded using Firebase Studio for rapid prototyping. Once a minimal functional app was achieved, the technology stack was switched to React + Vite, and GitHub Copilot was used extensively for iterative development, refactoring, and UI/UX improvements.

---

## How AI Was Used

### 1. Iterative UI/UX Improvements

- **Prompt:**  
  *"I want you to help me to redesign the UI, to look like a professional admin dashboard to manage the entities Sites, Offices, and Bookings."*

- **Result:**  
  Copilot provided step-by-step guidance and code for implementing a modern dashboard layout, navigation, and responsive design using Tailwind CSS.

---

### 2. Debugging and Refactoring

- **Prompt:**  
  *"No routes matched location '/sites'"*  
  *"The MuiDrawer-paper is not above the drawer. It is stuck to the left."*

- **Result:**  
  Copilot helped identify routing and layout issues, suggesting concise code changes to fix navigation and sidebar rendering.

---

### 3. Feature Addition and API Integration

- **Prompt:**  
  *"Add a new column to see (view button) the detail of a site."*  
  *"Create a SiteDetailsPage.tsx to show the information of the selected site. Create a CreateOfficeForm.tsx and put it below the site information (as offices and bookings). Validate each field, and disable the button if the form is not valid. Remember to use the CreateOfficeDto to invoke the API."*

- **Result:**  
  Copilot generated new components and pages, including form validation logic and API integration, following project conventions.

---

### 4. Docker and Deployment

- **Prompt:**  
  *"Deploy this React Vite application using Docker Compose. You need a Dockerfile, a .dockerignore file, and a docker-compose.yml. The production deployment uses a multi-stage build with Nginx to serve the static files."*

- **Result:**  
  Copilot provided ready-to-use Docker and Nginx configuration for production deployment.

---


## Summary

Throughout the project, GitHub Copilot was used as an interactive assistant for:

- Generating and refactoring code
- Solving bugs and UI issues
- Integrating APIs and validating forms
- Writing deployment scripts and documentation

Short, focused prompts were used to request specific changes, improvements, or explanations, making Copilot an integral part of the development workflow.
