# INFR3120-Fall26-Project
## Group 31 - Project Part 2 

## Project Overview 
Curate is the name of our web based event planning application. It is designed to organize various types of events. These events vary from birthdays, weddings, corporate events, or a regular party. The goal is to reduce complexity by providing an accessible platform for the details of events to be managed all in one place. Our team aims to develop a straightforward interface that removes the requirement to navigate through multiple platforms. 

Curate highlights different event categories and the navigation leads users to its main features. Users will be able to create new events through the event creation form and view existing events through the dashboard. The platform's intended purpose is to support functions such as viewing, editing and deleting event records. 

The development process behind Curate includes the use of Node.js, Express.js, EJS, HTML, CSS and database integration. Project part 1 focuses on the foundation of the application. This includes the development of the functional homepage, original branding, event creation functionality, and the listing interface. Overall, our intended purpose with Curate was to demonstrate our team’s understanding of web application development, routing, server side rendering and database integration. 

## Technologies Used
- Visual Studio Code
- Node.js: run the application on local server
- Express.js: configured web app and manage routing
- Express generator: generated initial project structure with EJS as view engine
- EJS: created homepage and render dynamic content 
- HTML: structured homepage, navigation, hero section, event categories and footer
- CSS: styled the website (colours, text, spacing, images, buttons and layouts)
- Github: version control, tracking individual contributions and collaboration
- MongoDB Atlas
- Mongoose
- REST API
- Angular
- Render

## Team Members and Contribution
### Christina Bheir 
**Part 1**
- Setup of the initial express generator using EJS as view engine
- Configured intial express app structure: app.js, routes, views and public folders
- Created index.ejs to develop Curate homepage, nav bar, hero section, event categories & footer
- Created & integrated original Curate logo and branding
- Added event category images for birthdays, weddings, corporate events, parties
- Created & modified style.css for the styling of the homepage, navigation, background image, event category cards, buttons & footer
- Implemented CSS styling to adjust to different screen sizes
- Created the "Create Your Event" hero button linking it to the event creation page
- Configured indejx.js to handle homepage using an Express GET route & render the EJS view
- Created temporary event creation page & route to allow navigation testing before the functional form is integrated
- Created project description & documented responsibilities of each role
- Created Github repository & invited collaborators
- Created README.md for documentation
- Responsible for combining the final demo video together and uploading it
- Testing final application 
- Prepare final ZIP file for submission

**Part 2**
- Reviewed and improved the existing Curate homepage 
- Configured the Angular frontend within the existing curate project according to course materials 
- Installed and configured bootstrap, font awesome, jQuery and req dependencies for the angular frontend 
- Configured angular.json to integrate frontend stylesheets, scripts and libraries 
- Created reusable angular header, main navigation and footer components 
- Converted the existing EJS homepage into an Angular component 
- Maintained and integrated the original curate logo, event category images and branding 
- Improved typography, colours, spacing, page layouts and responsive styling 
- Created the angular Login page interface with username and password fields 
- Created the angular Register page interface with username, password, email and display name fields 
- Implemented consistent styling for the Login and Register pages using the existing curate colour palette 
- Configured app.routes.ts to handle navigation between the homepage, Login and Register pages 
- Prepared the authentication interfaces and shared navigation component for backend authentication integration 
- Prepared the angular frontend structure for event management components and REST API integration 
- Tested the Angular homepage, Login and Register interfaces 
- Identified and resolved Angular routing and HTML template errors 
- Adjusted the angular production build budget to accommodate the installed frontend libraries 
- Successfully compiled the Angular application for production using ng build 
- Prepared the angular frontend for deployment to a separate cloud application container
- Responsible for combining the final demo & presentation video together and uploading it
- Prepare final ZIP file for submission

### Harrison Golden

**Part 1**
- Created events.ejs to display available events in an HTML table
- Created event-details.ejs to display detailed information about a selected event
- Created edit-event.ejs to allow users to modify existing event information
- Created events.js to handle event listing, individual event details, editing and deletion using Express GET and POST routes
- Implemented basic validation on submitted forms
- Added functionality to delete an event and redirect the user to the event listing page
- Added CSS styling for the events table, edit form and delete button
- Added navigation links to allow users to access the event listing and related pages
- Configured and deployed the project to Render

**Part 2**
- Reviewed and improved existing event creation, listing, details, editing and deletion functionality
- Created the Event model using Mongoose to define the structure of event documents
- Connected the event management functionality to MongoDB Atlas
- Replaced temporary array storage with persistent MongoDB storage
- Updated existing Express routes to perform CRUD operations using Mongoose
- Created events-api.js to handle REST API requests for Angular integration
- Implemented GET, POST, PUT and DELETE endpoints for event management
- Configured environment variables to securely store database connection credentials
- Implemented server-side validation for event creation and updates
- Implemented API error handling for invalid event information, invalid IDs and missing events
- Tested database connectivity, data persistence and all CRUD operations
- Created API.md to document the backend endpoints, request formats and responses for Angular integration
- Prepared backend configuration for deployment to a new cloud application container
- Configured CORS middleware to support communication between the Angular frontend and Express backend
- Configured the permitted frontend origin using environment variables
- Tested cross-origin API communication and HTTP preflight requests
- Integrated authentication middleware into the existing event creation, editing and deletion routes.
- Tested protected routes to prevent unauthenticated event modifications.
- Verified authenticated CRUD operations and database persistence.
- Integrated backend session management with MongoDB Atlas.
- Configured production session cookies and request origin validation.
- Configured environment variables for secure backend deployment.
- Integrated authentication and credential support into the existing CORS configuration.
- Deployed the Express backend to a new Render cloud application container.
- Configured production environment variables and secure session management.
- Tested deployed authentication, protected CRUD operations and MongoDB Atlas connectivity.
- Verified that unauthenticated users cannot create, update or delete events through the deployed API.

### Nerrosan Kajendiran

**Part 1**
- Created createEvent.ejs in order to allow users to make events
- HTML form was added in order for users to enter the event name, date, location, and description
- get and post routes in events.js were added in order to display the form/process new event 
- Validation was added to check all required fields are filled out before creating an event
- Used JavaScript to generate a new ID for each event
- Functionality was added to save new events to old array
- Redirecting was added to the events listing page post event is addition

**Part 2**
- Created a User model to store user information in MongoDB
- Added registration, login and logout functionality
- Securely store and verify passwords
- Added validation to prevent duplicate accounts and invalid inputs
- Used sessions to keep users logged in
- Added authentication to prevent users from modifying events without logging in
- Helped connect and test the Angular frontend with the Express backend
- Fixed connection errors in GitHub Codespaces
- Tested registration, login, logout, and event creation, editing and deletion
- Pushed code changes to GitHub

## Links

## Github Repository Link
https://github.com/cbheir/INFR3120-Fall26-Project.git 

# Part 1 Links
## Deployed Render Website Link:
https://infr3120-fall26-project-rm49.onrender.com	

## Demonstration Video Link: 
https://youtu.be/v2Oucg6wqAQ 

# Part 2 Links

## Deployed Render Back End Website Link:
https://curate-backend-div3.onrender.com

## Deployed Render Front End Website Link:
https://curate-frontend-ui51.onrender.com

## Demonstration Video Link: 
https://youtu.be/Oud2L2JDZZI?si=QB0tPE-rc64oDjWy

## Development and Testing Website Link (not part of submission link)
https://improved-space-orbit-6qxvrx5qjwxhrqj7-4201.app.github.dev/
- Please note that this link was used for development and testing purposes. It may be unavailable.
## References and Code Attribution
- Christina Bheir 
    - INFR3120: Week 1 - Basics of HTML and CSS
        - HTML5 document structure, headings, paragraphs, images, hyperlinks & div elements
        - CSS selectors, ID's, classes, stylesheets
        - Used concepts in views/index.ejs and public/stylesheets/style.css
    - INFR3120: Week 3 - Structuring pages with HTML5 semantic markup & responsive design
        - Referenced concepts related to organizing webpage content, navigation & sections
        - Web design principles and CSS media queries
    - INFR3120: MEAN Stack Development
        - Applied in Node.js and Express.js concepts
        - Express generator was used to establish structure 
        - Configured EJS as view engine & used express routing to display homepage & event creation placeholder
    - https://www.pexels.com/search/event%20planning/ 
        - free stock images for birthday, wedding, corporate events, parties
    - Canva 
        - Used the platform to create the original logo 
    - ChatGPT for troubleshooting minor errors in VSC
    - Week 11 Recorded Lecture on CRUD and authentication
    - Week 12 Recorded Lecture on Angular
    - Week 12 supporting material and links
    - https://docs.angularjs.org/guide/introduction 
    - https://www.w3schools.com/angular/angular_intro.asp 


- Harrison Golden
    - INFR3120 HTML and CSS Lecture material
        - Used for HTML tables, hyperlinks, navigation, forms, input fields, buttons and CSS styling
    - INFR3120 MEAN Stack Development Lecture slides
        - Express.js routing and route handlers
        - Request and response objects, including req.params and req.body
        - Response methods including res.render(), res.redirect(), res.status(), res.send() and res.json()
        - EJS templating and displaying dynamic information
        - Express application structure and rendering views
    - INFR3120 MongoDB Lecture slides
        - Creating Mongoose schemas and models
        - Retrieving and creating MongoDB documents
        - Returning database information through JSON responses
        - Developing REST API endpoints
    - INFR3120 MongoDB Cloud Deployment Lecture
        - Configuring MongoDB Atlas
        - Establishing database connectivity
        - Configuring the database connection string
    - INFR3120 November 16 CRUD Lecture
        - Implementing asynchronous database operations using async/await
        - Retrieving documents using find() and findById()
        - Creating documents using save()
        - Updating documents using findByIdAndUpdate()
        - Deleting documents using deleteOne()
        - Handling database errors using try/catch

    - External Code / Online References
        - Express.js Routing
            - https://expressjs.com/en/5x/guide/routing/
            - Referenced for route parameters, form submissions, rendering pages and redirecting users
        - Express.js Error Handling
            - https://expressjs.com/en/guide/error-handling.html
            - Referenced for API error-handling middleware
        - Mongoose Validation
            - https://mongoosejs.com/docs/validation.html
            - Referenced for required schema fields and enabling validation during updates
        - Mongoose Schema Types
            - https://mongoosejs.com/docs/schematypes.html
            - Referenced for schema field configuration and removing unnecessary whitespace
        - Mongoose Model API
            - https://mongoosejs.com/docs/api/model.html
            - Referenced for returning updated documents and specifying the existing MongoDB collection
        - Mongoose Error Handling
            - https://mongoosejs.com/docs/api/error.html
            - Referenced for handling ValidationError and CastError
        - Node.js CLI Documentation
            - https://nodejs.org/api/cli.html
            - Referenced for loading local environment variables
        - Claude.ai
            - Assisted with deleting events using splice() and confirming deletion using confirm() during Part 1
            - Assisted with adapting course examples to the Curate application
            - Assisted with environment variable configuration, troubleshooting and backend testing
        - MDN Cross-Origin Resource Sharing (CORS)
        - https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
        - Referenced for cross-origin communication and preflight requests
        - Express CORS Middleware
        - https://expressjs.com/en/resources/middleware/cors.html
        - Referenced for configuring CORS middleware and permitted frontend origins
        - Express Session — Session management, cookie configuration and production security.
        https://expressjs.com/en/resources/middleware/session.html

        - Connect Mongo — Persistent session storage using MongoDB.
        https://www.npmjs.com/package/connect-mongo

        - Express Behind Proxies — Reverse proxy configuration for cloud deployment.
        https://expressjs.com/en/guide/behind-proxies.html

        - OWASP CSRF Prevention — Request origin validation.
        https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html

        - Node.js Crypto — Generating a secure session secret.
        https://nodejs.org/api/crypto.html

        - https://expressjs.com/en/5x/guide/routing/

- Nerrosan Kajendiran
    - INFR3120 HTML and CSS Lecture material
        - Used for HTML forms, input fields, labels, buttons and basic styling
    - INFR3120 JavaScript Fundamentals Lecture material
        - Used for variables, functions, conditional statements and arrays
    - INFR3120 MEAN Stack Development Lecture slides
        - Express.js GET and POST routes
        - Using req.body to collect user information
        - Using res.render() and res.redirect()
        - Using res.status() and res.json() for API responses
    - INFR3120 MongoDB Lecture slides
        - Creating Mongoose schemas and models
        - Storing and retrieving user information
        - Checking for existing user accounts
    - INFR3120 November 16 CRUD Lecture
        - Using async/await for database operations
        - Using findOne() to retrieve user information
        - Handling errors using try/catch
    - Week 11 Recorded Lecture on CRUD and authentication
        - User registration and login
        - Authentication and protected routes
        - Session-based authentication

    - External Code / Online References
        - Express.js Routing
            - https://expressjs.com/en/guide/routing.html
            - GET and POST routes and handling form submissions
        - W3Schools JavaScript Arrays
            - https://www.w3schools.com/js/js_arrays.asp
            - Using arrays and the .push() method
        - W3Schools HTML Forms
            - https://www.w3schools.com/html/html_forms.asp
            - Creating forms and submit buttons
        - Mongoose Models
            - https://mongoosejs.com/docs/models.html
            - Creating the User model
        - bcrypt
            - https://www.npmjs.com/package/bcrypt
            - Password hashing and verification
        - Express.js Middleware
            - https://expressjs.com/en/guide/using-middleware.html
            - Protecting routes from unauthorized users
        - Express Session
            - https://expressjs.com/en/resources/middleware/session.html
            - Managing user login sessions
        - MDN Cross-Origin Resource Sharing (CORS)
            - https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
            - Communication between the frontend and backend
        - ChatGPT
            - Assisted with troubleshooting

            
