import request from './request'
import {Resp} from "./Resp.ts";

export interface EmployeeDTO {
    id: string
    staffNumber: string
    cnName: string
    enName: string
    phone: string
    email: string
    jobTitle: string
}

/**
 * 获取员工列表
 */
export const listEmployees = () :Promise<EmployeeDTO>=> {
    return request.get('/api/v1/employee/list')
}

/**
 * 员工表单命令
 */
export interface EmployeeCmd {
    id?: string
    staffNumber: string
    cnName: string
    enName: string
    phone: string
    email: string
    jobTitle: string
}

/**
 * 保存员工
 */
export const saveEmployee = (cmd:EmployeeCmd):Promise<Resp<void>> => {
    return request.post('/api/v1/employee/save', cmd)
}