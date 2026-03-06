import express from 'express'
import { getuserdata, getuserdataId, postuserData } from '../controller/controller.js';


const routes = express.Router();

routes.get('/', getuserdata);

routes.get('/:id',getuserdataId);

routes.post('/', postuserData);

export default routes;
