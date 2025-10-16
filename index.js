// 1. Import json-server
const JSONServer = require('json-server');

// 2. Create server
const rBuilder = JSONServer.create();

// 3. Create middleware
const middleware = JSONServer.defaults();

// 4. Define port to run the server
const PORT = process.env.PORT || 3000;

// 5. Use middleware
rBuilder.use(middleware);

// 6. Import db.json file
const router = JSONServer.router("db.json");

// 7. Use router
rBuilder.use(router);

// 8. Tell server to listen for client requests
rBuilder.listen(PORT, () => {
    console.log(`Resume Builder started at PORT number ${PORT}`);
});
