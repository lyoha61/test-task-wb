const requireEnv = [
	"WB_API_TOKEN",
  "DB_HOST",
  "DB_PORT",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
  "GS_SERVICE_ACCOUNT_KEY_PATH",
  "GS_TABLE_IDS",
];

export function checkEnv() {
	const missing = requireEnv.filter(key => !process.env[key]);
	if (missing.length > 0) {
		throw new Error(`Отсутствуют обязательные переменные среды: ${missing.join(", ")} `);
	}
}