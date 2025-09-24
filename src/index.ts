import { db } from "../db/knex";
import { checkEnv } from "./config/checkEnv";
import { startCron } from "./cron";

if (process.env.NODE_ENV === 'dev') {
	import('dotenv').then(dotenv => dotenv.config()) ;
}

async function bootstrap() {
	try {
		await db.raw("SELECT 1");
		checkEnv();
		console.log('Сервис WB Tariffs запущен');

		startCron();

	} catch (err) {
		console.error('Ошибка при старте приложения', err);
		process.exit(1);
	}

}

bootstrap();
