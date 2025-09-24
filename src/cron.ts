import cron from "node-cron";
import { fetchTariffs } from "./services/fetchWbTariffs";
import { saveTariffs } from "./services/saveTariffs";
import { publishToSheets } from "./services/sheetsPublisher";

async function updateTariffs() {
	try {
		const tariffs = await fetchTariffs();
		await saveTariffs(tariffs);
		console.log('Тарифы сохранены в БД');

		await publishToSheets(
			process.env.GS_TABLE_IDS!.split(','),
			process.env.GS_SERVICE_ACCOUNT_KEY_PATH!
		);
		console.log('Тарифы обновлены в Google Sheets');
	} catch (err) {
		if (err instanceof Error) {
			console.error(`Ошибка при обновлении тарифов ${err.message}`);
		} else {
			console.error('Ошибка при обновлении тарифов', err);
		}
	}
}

export function startCron() {
	cron.schedule('0 * * * *', () => {
		console.log('Запуск cron-задачи...');
		updateTariffs();
	})
}