import request from '@/utils/request'
import type {
  GetViolationsParams,
  ViolationsResponse,
  DeleteViolationRequest,
  DeleteViolationResponse,
  GetAbnormalOperationsParams,
  AbnormalOperationsResponse,
  BlockAbnormalOperationRequest,
  BlockAbnormalOperationResponse,
} from '@/types/content'

// 获取违规内容
export const getViolations = (params: GetViolationsParams): Promise<ViolationsResponse> => {
  return request.get('/admin/content/violations', { params })
}

// 删除违规内容
export const deleteViolation = (data: DeleteViolationRequest): Promise<DeleteViolationResponse> => {
  return request.post('/admin/content/violation/delete', data)
}

// 获取异常操作
export const getAbnormalOperations = (
  params: GetAbnormalOperationsParams
): Promise<AbnormalOperationsResponse> => {
  return request.get('/admin/content/abnormal', { params })
}

// 拦截异常操作
export const blockAbnormalOperation = (
  data: BlockAbnormalOperationRequest
): Promise<BlockAbnormalOperationResponse> => {
  return request.post('/admin/content/abnormal/block', data)
}
