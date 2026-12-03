const corsOptions = {
  origin: [process.env.CORS_ORIGIN, "http://localhost:3000"],
  methods: "GET,POST,PATCH,DELETE",
  credentials: true,
  optionsSuccessStatus: 200,
  allowedHeaders: ["Content-Type", "Authorization"],
};

module.exports = corsOptions;
