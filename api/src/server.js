import { createApp } from './app.js';

const port = Number(process.env.PORT) || 4000;

const server = createApp().listen(port, (err) => {
	if (err) {
		console.error(`shelf-api could not start: port ${port} is already in use. Stop the other server first.`);
		process.exit(1);
	}
	console.log(`shelf-api  ->  http://localhost:${port}`);
	console.log('');
	console.log('  books      GET  http://localhost:' + port + '/api/books');
	console.log('  sign in    POST http://localhost:' + port + '/api/auth/login');
	console.log('             { "email": "josh@example.com", "password": "password123" }');
	console.log('  slow it    GET  http://localhost:' + port + '/api/books?delay=2000');
	console.log('  break it   GET  http://localhost:' + port + '/api/books?fail=500');
	console.log('  start over POST http://localhost:' + port + '/api/reset');
	console.log('');
	console.log('Data lives in memory. Stopping this server forgets every change.');
});

for (const signal of ['SIGTERM', 'SIGINT']) {
	process.on(signal, () => {
		server.close(() => process.exit(0));
	});
}