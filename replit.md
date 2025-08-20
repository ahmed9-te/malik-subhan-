# Overview

This is a professional pharmaceutical sales and supply website for Malik Subhan Rauf, a medical representative with 9+ years of experience in oncology medicine supply. The website serves as a digital business card and contact platform for doctors, wholesalers, and oncology patients in Rawalpindi & Islamabad. It features a dark, futuristic design with medical-themed animations including DNA helixes, floating molecules, neural networks, and glowing pharmaceutical elements.

The website includes four main sections: Home (hero section with experience highlights), About (professional timeline), Services (pharmaceutical offerings), and Contact (form for medicine requirements). The site emphasizes trust, professionalism, and expertise in oncology and specialized medicine supply.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Flask with Jinja2 templating engine for server-side rendering
- **Styling**: Bootstrap 5 for responsive grid system combined with custom CSS animations
- **Animations**: CSS-based medical animations (DNA helix, floating molecules, neural networks) with JavaScript enhancements
- **Typography**: Google Fonts (Orbitron for headings, Exo 2 for body text) for futuristic medical aesthetic
- **Icons**: Font Awesome for consistent iconography

## Backend Architecture
- **Framework**: Flask (Python) with modular route separation
- **Form Handling**: Flask-WTF with WTForms for secure form validation and CSRF protection
- **Email System**: Flask-Mail for contact form submissions via Gmail SMTP
- **Configuration**: Environment-based configuration for production deployment
- **Middleware**: ProxyFix for proper header handling behind reverse proxies

## Design Pattern
- **MVC Pattern**: Clear separation between models (forms.py), views (templates/), and controllers (routes.py)
- **Template Inheritance**: Base template with extending child templates for consistent layout
- **Component-Based CSS**: Modular CSS with CSS variables for theming and reusable animations
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with animations

## Security Features
- **CSRF Protection**: Flask-WTF provides automatic CSRF token generation and validation
- **Input Validation**: Server-side validation with length limits and format checks
- **Environment Variables**: Sensitive configuration stored in environment variables
- **Email Sanitization**: Contact form data is sanitized before email transmission

# External Dependencies

## Email Service
- **Gmail SMTP**: Used for contact form email delivery
- **Configuration**: Requires MAIL_USERNAME and MAIL_PASSWORD environment variables
- **Authentication**: Uses TLS encryption for secure email transmission

## Content Delivery Networks
- **Bootstrap 5**: CDN for responsive CSS framework
- **Font Awesome 6**: CDN for medical and pharmaceutical icons
- **Google Fonts**: CDN for Orbitron and Exo 2 typography

## Python Libraries
- **Flask**: Core web framework for routing and templating
- **Flask-Mail**: Email functionality for contact form
- **Flask-WTF**: Form handling and CSRF protection
- **WTForms**: Form validation and rendering
- **Werkzeug**: WSGI utilities and ProxyFix middleware

## Deployment Requirements
- **Environment Variables**: SESSION_SECRET, MAIL_USERNAME, MAIL_PASSWORD
- **Port Configuration**: Runs on port 5000 with host binding to 0.0.0.0
- **Static Files**: CSS and JavaScript files served from static/ directory