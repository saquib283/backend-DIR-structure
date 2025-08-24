import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middlewares/error.middleware.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

const limiter = rateLimit({
    windowMs:15*60*1000,
    max:100,
    standardHeaders:true,
    legacyHeaders:false,
    message:"Too many requests from this IP, please try again later"
})
app.use(limiter);

app.use(helmet({
    frameguard: { action: 'deny' }, 
    hsts: { maxAge: 31536000, includeSubDomains: true },
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "trusted-scripts.com"],
        },
    },
    referrerPolicy: { policy: 'no-referrer' }, 
    xssFilter: true, 
    hidePoweredBy: true,
    permissionsPolicy: {
        features: {
            geolocation: ["'none'"],
            camera: ["'none'"],
            microphone: ["'none'"],
            payment: ["'none'"],
        },
    },
}));


app.disable('x-powered-by');
app.use(express.json(
    {
        limit:"16kb"
    }
));
app.use(express.static("public"));
app.use(cookieParser());
app.use(
    express.urlencoded({
        extended: true,
        limit: "16kb",
    })
);
app.use(cookieParser());
app.use(cors(
    {
        origin:process.env.CORS_ORIGIN
    }
));


// //===============Routes ================//
// User Routes
// import userRoutes from "./routes/user.routes.js";
// app.use("/api/v1/users",userRoutes);



app.use(errorHandler);
export default app;