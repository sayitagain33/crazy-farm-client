import { request } from "./request";

export async function getCurrentUser() {
  return await request.get("/user/me");
}

export async function getUserPlots() {
  return await request.get("/user/plots");
}

export async function plantCrop(plotId, cropId) {
  return await request.post("/user/plant", {
    plot_id: plotId,
    crop_id: cropId,
  });
}

export async function harvestCrop(plotId) {
  return await request.post(`/user/harvest/${plotId}`);
}

export async function getMyCrops() {
  return await request.get("/user/my-crops");
}

export async function getGoldLogs(params = {}) {
  const { page = 1, page_size = 20, biz_type = null } = params;
  const queryParams = new URLSearchParams();
  queryParams.set("page", page);
  queryParams.set("page_size", page_size);
  if (biz_type !== null && biz_type !== undefined) {
    queryParams.set("biz_type", biz_type);
  }
  return await request.get(`/user/gold-logs?${queryParams.toString()}`);
}

export async function unlockPlot(plotNo) {
  return await request.post(`/plots/unlock/${plotNo}`);
}

export async function getGameData() {
  return await request.get("/user/game-data");
}
