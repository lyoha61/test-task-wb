import { db } from "../db/knex";
import { startCron } from "./cron";
import dotenv from "dotenv";
dotenv.config();

async function bootstrap() {
	try {
		await db.raw("SELECT 1");
		console.log('Сервис WB Tariffs запущен');

		startCron();

	} catch (err) {
		console.error('Ошибка при старте приложения', err);
		process.exit(1);
	}

}

bootstrap();
