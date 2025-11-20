#  Bite Box: Swiggy ClonE 

A modern, fast, and responsive front-end application replicating the core features and user experience of a popular food delivery service.

## Key Features

* **Restaurant Listing:** Displays 50 dynamically generated mock restaurants on the homepage.
* **Search & Filter:** Functional search bar to filter restaurants by name.
* **Dynamic Routing:** Seamless navigation to individual restaurant menu pages (e.g., `/restaurant/R101`).
* **Interactive Accordion:** Menu categories on the restaurant page can be toggled open/closed.
* **Redux Cart Management:** A fully functional cart system allowing users to add and remove items across different components.
* **Responsive UI:** Styled entirely with **Tailwind CSS** for a modern, mobile-friendly look.

##  Tech Stack

| Category | Technology |
| :--- | :--- |
| **Frontend Core** | React (Hooks & Functional Components) |
| **State Management**| Redux Toolkit (for Cart) |
| **Styling** | Tailwind CSS (Utility-first framework) |
| **Routing** | React Router DOM |
| **Bundler** | Parcel (Used for rapid development and bundling) |

##  Setup and Installation

Follow these steps to get the application running on your local machine:

### Prerequisites

You must have **Node.js** and **npm** (or yarn) installed on your system.

### Installation

1.  **Clone the Repository (If applicable) or Navigate to the Directory:**
    ```bash
    cd your-project-name
    ```

2.  **Install Dependencies:** Install all necessary Node packages from the `package.json` file.
    ```bash
    npm install
    ```

3.  **Start the Application:** Run the development server using Parcel.
    ```bash
    npm start
    ```
    The application will open automatically in your browser, typically at `http://localhost:1234`.

---

## Important Note on Data Source

Due to robust anti-bot measures implemented by the third-party API (Swiggy) that block direct browser access with **403 Forbidden** errors, the application uses **local, self-generated mock data** (`mockRestaurantList.js`, `mockMenuData.js`).

* **Purpose:** This choice guarantees that the essential front-end features—filtering, routing, accordion logic, and cart state—are **100% functional and demonstrably correct** for evaluation.
---
##  Image and Styling Notes
* **Image Source:** Restaurant and menu item images are sourced from local placeholder files or stable external public URLs to ensure they display reliably, bypassing the unstable Swiggy CDN paths.
* **Layout:** The main content is constrained to a centered grid, and the application uses a dark/warm color palette for high contrast and a professional look.

---

