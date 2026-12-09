import winston from "winston";

const logger = winston.createLogger({
    level: 'info',

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ), 
    transports: [
        //save all important logs
        new winston.transports.File({
            filename: 'logs/error.log',
            level: 'error'
        }),
        //save normal activity logs
        new winston.transports.File({
            filename: 'logs/activity.log',
            level: 'info'
        })
    ]
});

export default logger;