import { request } from './request'

export async function getCrops() {
  return await request.get('/crops/all')
}

export async function batchPlantCrop(cropId) {
  return await request.post('/crops/batch-plant', { crop_id: cropId })
}