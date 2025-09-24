import dotenv from "dotenv";
dotenv.config();

export type Tariff = {
  box_id: string;
  coef: number;
  price: number;
}

export async function fetchTariffs(): Promise<any> {
  const WB_API_TOKEN = process.env.WB_API_TOKEN;
  const today = new Date().toISOString().slice(0, 10);

  const res = await fetch(`https://common-api.wildberries.ru/api/v1/tariffs/box?date=${today}`, {
    headers: {
      'Authorization': `Bearer ${WB_API_TOKEN}`
    }
  })
  
  const data = await res.json();
  return data.response.data.warehouseList.map((w: any) => ({
    box_id: w.warehouseName,
    coef: parseFloat(w.boxDeliveryCoefExpr.replace(',', '.')),
    price: parseFloat(w.boxDeliveryBase.replace(',', '.')),
  }))

}
