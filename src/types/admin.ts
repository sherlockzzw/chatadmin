// 管理员信息
export interface AdminInfo {
  id: number;
  name: string;
  role_id: number;
  role_name: string;
  created_at: number;
  updated_at: number;
}

// 获取管理员列表参数
export interface GetAdminsParams {
  page: number;
  page_size: number;
}

// 获取管理员列表响应
export interface GetAdminsResponse {
  code: number;
  msg: string;
  data: {
    admins: AdminInfo[];
    total: number;
  };
}

// 创建管理员请求
export interface CreateAdminRequest {
  name: string;
  password: string;
  role_id: number;
}

// 创建管理员响应
export interface CreateAdminResponse {
  code: number;
  msg: string;
  data?: {
    admin: AdminInfo;
  };
}

// 更新管理员请求
export interface UpdateAdminRequest {
  id: number;
  password?: string;
  role_id: number;
}

// 更新管理员响应
export interface UpdateAdminResponse {
  code: number;
  msg: string;
}

// 删除管理员响应
export interface DeleteAdminResponse {
  code: number;
  msg: string;
}