import { fetchTariffs } from "./services/fetchWbTariffs";
import { saveTariffs } from "./services/saveTariffs";

async function  main() {
  const tariffs = await fetchTariffs();
  await saveTariffs(tariffs);
  console.log('Тарифы сохранены');
}

main().catch(console.error);