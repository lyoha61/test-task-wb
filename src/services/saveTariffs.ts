import { Tariff } from "./fetchWbTariffs";
import { db } from "../../db/knex";

export async function saveTariffs(tariffs: Tariff[]) {
  const today = new Date().toISOString().slice(0, 10);

  for (const t of tariffs) {
    await db("tariffs")
      .insert({ 
        box_id: t.box_id, 
        coef: t.coef, 
        price: t.price, 
        day: today
      })
      .onConflict(['box_id', 'day'])
      .merge()
  }
}