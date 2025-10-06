import express from 'express';
import swaggerUiExpress from 'swagger-ui-express';
import { readFile } from 'fs/promises';
import yaml from 'js-yaml';


const file = await readFile(new URL('../docs/api-docs.yaml', import.meta.url), 'utf8');
const swaggerDocument = yaml.load(file);

export function swaggerRoutes() {
    const router = express.Router();
    router.use('/api-docs', swaggerUiExpress.serve);
    router.get('/api-docs', swaggerUiExpress.setup(swaggerDocument));
    return router;
}