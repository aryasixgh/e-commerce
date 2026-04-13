import cron from "node-cron";
import { cleanUpOrder } from "./utils/cleanUpOrders.util";

export const initCronJobs = () => {
  cron.schedule("*/30 * * * *", async () => {
    console.log("#--- Running Expired Order Cleanup ---#");
    await cleanUpOrder();
  });
};
