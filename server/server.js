import 'dotenv/config';
import app from './src/app.js';
// import connectDb from './src/config/db.js';
import serverless from 'serverless-http';

// const PORT = process.env.PORT || 8080;


// Start accepting requests only after MongoDB is ready.
// let server;
// connectDb()
//     // .then(() => {
//     //     server = app.listen(PORT, () => {
//     //         console.log(`🚀 [Student Management System Server] Listening on port ${PORT} (${process.env.NODE_ENV || 'development'} mode)`);
//     //     });
//     // })
//     .then(()=>{
//         server = app
//     })
//     .catch((error) => {
//         console.error('[Startup Error] Database connection failed:', error.message);
//         process.exitCode = 1;
//     });

// export default server;
export const handler = serverless(app);

export default handler;


