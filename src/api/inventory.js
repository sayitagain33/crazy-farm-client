import { request } from './request'

export async function getInventory() {
  return await request.get('/user/inventory')
}

export async function sellItem(inventoryId) {
  return await request.post(`/user/sell/${inventoryId}`)
}