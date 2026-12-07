let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

let indexRouter = require('./routes/index');
let usersRouter = require('./routes/users');
let eventsRouter = require('./routes/events');
let eventsApiRouter = require('./routes/events-api');

let cors = require('cors');

if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is required');
}
// To import express session to manage user login sessions
let session = require('express-session');
const { MongoStore } = require('connect-mongo');
let DB = require('./config/db');

// To import the authentication routes
let authRouter = require('./routes/auth');
let app = express();
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
    app.set('trust proxy', 1);
}

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// To configure sessions to maintain user login status
// Store user login sessions in MongoDB.
// Store user login sessions in MongoDB.
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: DB.URI
    }),
    cookie: {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 1000 * 60 * 60
    }
}));
const frontendOrigin =
    process.env.FRONTEND_URL || 'http://localhost:4200';

app.use(cors({
    origin: frontendOrigin,
    credentials: true
}));

// Reject state-changing requests from untrusted origins.
app.use(function(req, res, next) {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        const origin = req.get('Origin');
        if (
    origin !== frontendOrigin &&
    !(process.env.CODESPACES === 'true' && origin === 'http://localhost:4201')
) {
            return res.status(403).json({
                message: 'Request origin not allowed'
            });
        }
    }

    next();
});
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/events', eventsRouter);
// To login and logout routes to the application
app.use('/api/auth', authRouter);
app.use('/api/events', eventsApiRouter);
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));});
// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');});
let mongoose = require('mongoose');

require('./models/event');
mongoose.connect(DB.URI)
    .then(function() {
        console.log('MongoDB connected successfully');})
    .catch(function(error) {
        console.log('MongoDB connection failed:', error.message);});
module.exports = app;
