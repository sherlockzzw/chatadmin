// 权限组信息
export interface PermissionGroup {
  id: number
  name: string
  description: string
  permissions: string[]
  is_default: boolean
  user_count: number
  created_at?: number
  updated_at?: number
}

export interface GetPermissionGroupsParams {
  page: number
  page_size: number
}

export interface PermissionGroupsResponse {
  code: number
  msg: string
  data: {
    groups: PermissionGroup[]
    total: number
  }
}

export interface CreatePermissionGroupRequest {
  name: string
  description?: string
  permissions: string[]
}

export interface CreatePermissionGroupResponse {
  code: number
  msg: string
  data?: {
    group: PermissionGroup
  }
}

export interface UpdatePermissionGroupRequest {
  id: number
  name?: string
  description?: string
  permissions?: string[]
}

export interface UpdatePermissionGroupResponse {
  code: number
  msg: string
}

export interface DeletePermissionGroupResponse {
  code: number
  msg: string
}

export interface AssignUserToGroupRequest {
  user_id: number
  group_id: number
}

export interface ToggleFeatureRequest {
  feature_key: string
  enabled: boolean
}

export interface CommonResponse {
  code: number
  msg: string
}
