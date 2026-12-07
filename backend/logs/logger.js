
import winston from "winston";

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        // Save error logs
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error"
        }),

        // Save all activity logs
        new winston.transports.File({
            filename: "logs/activity.log"
        }),

        // Display logs in terminal
        new winston.transports.Console()
    ]
});

export default logger;
