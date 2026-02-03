import { bootstrap } from './app.controller.js';
import dotenv from 'dotenv';

dotenv.config({ path: './src/config/.env' });

bootstrap();
