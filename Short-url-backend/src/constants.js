import 'dotenv/config';

const PORT = process.env.PORT || 8000;
const WHITELIST = process.env.WHITELIST || ["http://localhost:8000/"];
const NODE_ENV = process.env.NODE_ENV;
const MONGO_URL = process.env.MONGO_URL;


export { MONGO_URL, PORT, WHITELIST, NODE_ENV };
