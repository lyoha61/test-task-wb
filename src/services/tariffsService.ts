import {publishToSheets} from "./sheetsPublisher";

(async () => {
  await publishToSheets(
    process.env.GS_TABLE_IDS!.split(','),
    process.env.GS_SERVICE_ACCOUNT_KEY_PATH!
  )
})()
