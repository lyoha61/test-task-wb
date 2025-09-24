import { google } from "googleapis";
import {db} from "../../db/knex";

export async function  publishToSheets(sheetIds: string[], keyFilePath: string) {
  const auth = new google.auth.GoogleAuth({
    keyFile: keyFilePath,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  })

  const sheets = google.sheets({ version: 'v4', auth });

  const today = new Date().toISOString().slice(0, 10);
  const tariffs = await db('tariffs')
    .where({ day: today })
    .orderBy('coef', 'asc');

  const values = tariffs.map(t => [t.box_id, Number(t.coef), Number(t.price)]);

  for (const sheetId of sheetIds) {
    console.log('sheetId:', sheetId);
    await sheets.spreadsheets.values.update({
      spreadsheetId: sheetId,
      range: 'stocks_coefs!A1',
      valueInputOption: 'RAW',
      requestBody: {
        values: [['Box ID', 'Coef', 'Price'], ...values],
      }
    });
    console.log(`Обновлено в таблицу ${sheetId}`)
  }

}
