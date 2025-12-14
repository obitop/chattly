const {app, wss} = require('./server')

const INFOPORT = 4000;

app.listen(INFOPORT, (err) => {
	console.info("Info server listening on ", INFOPORT);
});
