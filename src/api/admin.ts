import request from '@/utils/request';
import type {
  GetAdminsParams,
  GetAdminsResponse,
  CreateAdminRequest,
  CreateAdminResponse,
  UpdateAdminRequest,
  UpdateAdminResponse,
  DeleteAdminResponse,
} from '@/types/admin';

// 获取管理员列表
export const getAdmins = (params: GetAdminsParams): Promise<GetAdminsResponse> => {
  return request.get('/admin/admin-manager/admins', { params });
};

// 创建管理员
export const createAdmin = (data: CreateAdminRequest): Promise<CreateAdminResponse> => {
  return request.post('/admin/admin-manager/admin', data);
};

// 更新管理员
export const updateAdmin = (data: UpdateAdminRequest): Promise<UpdateAdminResponse> => {
  return request.put(`/admin/admin-manager/admin/${data.id}`, data);
};

// 删除管理员
export const deleteAdmin = (id: number): Promise<DeleteAdminResponse> => {
  return request.delete(`/admin/admin-manager/admin/${id}`);
};