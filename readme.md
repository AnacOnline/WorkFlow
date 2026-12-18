# WorkFlow

**WorkFlow** is a project management platform designed to help teams plan, organize, and track projects using two management approaches: **Scrum** or **Traditional Planning**. Teams select their methodology at project creation based on how they work.

---

## Workflow Overview

```text
Project Creation
  ├── Select Methodology (Scrum | Traditional Planning)
  ├── Configure Scope & Ownership (Tasks, Deadlines, Milestones, Backlogs)
  ├── Execute & Track (Sprints / Milestones, Assignments, Status Updates)
  └── Review & Iterate (Progress Monitoring, Reporting, Next Cycle)

```

---

## Features

* **Flexible Project Management:** Choose between Scrum and Traditional Planning when creating a project.
* **Scrum Methodology:** Organize work into sprints, manage backlogs, create tasks, and track progress.
* **Traditional Planning:** Organize projects using tasks, deadlines, milestones, and structured planning.
* **Task Management:** Create, assign, update, and track tasks.
* **Project Tracking:** Monitor project progress and team activities.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React + Vite |
| **Backend** | Python + Django + Django REST Framework |
| **Database** | MySQL |
| **Containerization** | Docker + Docker Compose |

---

## Architecture

WorkFlow uses a separated frontend/backend architecture:

* **React:** Handles the user interface and user interactions.
* **Django:** Provides the REST API and business logic.
* **MySQL:** Stores project, user, task, and planning data.
* **Docker:** Manages application services and the development environment.

---

## Getting Started

Setup instructions coming soon.

---

## Project Goal

Provide a flexible and intuitive project management experience that lets teams adopt the workflow that fits their needs rather than forcing a single management model.