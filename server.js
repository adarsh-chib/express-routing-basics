import express from 'express'
import routes from './routes/routes.js';

const app = express();
const PORT = 5000

app.use(express.json());
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});
