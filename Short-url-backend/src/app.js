import cors from "cors";
import express from "express";
import { WHITELIST } from "./constants.js";
import errorHandler from "./middlewares/errorHandler.middleware.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(express.static('public'));

// app.use(cors({
//     origin: WHITELIST,
//     credentials: true,
// }));

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || WHITELIST.includes(origin)) {
        callback(null, origin);
        //callback()
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true, // যদি cookie / auth দরকার হয়
  })
);

//define routes here
import healthCheckRoute from "./routes/healthCheck.route.js";
import shortUrlRoute from "./routes/shortUrl.routes.js";

app.use(healthCheckRoute);
app.use("/api/url", shortUrlRoute);

app.use(errorHandler);

export { app };

