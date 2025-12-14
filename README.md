Simplified Issue Tracker — Full-Stack Web Application

A clean, minimal, end-to-end Issue Tracking system built as part of a company assignment.
This project demonstrates my ability to build:

A RESTful backend (PHP + MySQL)

A functional, responsive frontend (HTML + Bootstrap + JS)

Full API ↔ Frontend integration

Proper validation, error handling & UI feedback

Good project structure and clean code

This README explains the system, decisions made, and how to run it.

----------------------------------------------------------------------------------------------------------------------


Features
✅ Issue List View

Displays all issues

Shows real-time status badges

Includes a search bar

Loading spinner while fetching data

✅ Create Issue

Form validation (title required)

Error feedback using SweetAlert

Saves data to MySQL via REST API

✅ Issue Detail / Edit View

View and update title, description & status

Color-coded status (Green/Orange/Red)

User-friendly alerts

🎨 UI & UX

Bootstrap 5 responsive layout

SweetAlert feedback

Clean card-based UI

Mobile friendly

🔌 REST API Backend

POST /issues → Create

GET /issues → List (supports ?status= filtering)

GET /issues/{id} → Get single issue

PUT /issues/{id} → Update

JSON responses + meaningful HTTP status codes
----------------------------------------------------------------------------------------------------------------------

Technologies Used
Frontend

HTML5

Bootstrap 5

JavaScript

SweetAlert2 (UX feedback)

Backend

PHP (REST API)

PDO for database interaction

MySQL database
----------------------------------------------------------------------------------------------------------------------

How to Run the Project (Local Setup)
1. Install & Start XAMPP

Start Apache and MySQL.

2. Create project folder

Place project in:  C:\xampp\htdocs\issue-tracker\

3. Setup Database

Go to:
http://localhost/phpmyadmin

4. Configure Backend

Check backend/config.php:
    $host = "localhost";
$db_name = "issue_tracker";
$username = "root";
$password = "";

5. Launch Frontend

Open in browser:http://localhost/issue-tracker/frontend/index.html
