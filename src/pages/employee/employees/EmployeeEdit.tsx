import React from 'react';
import {Form, FormInstance, Input} from 'antd';
import {EmployeeCmd} from "../../../api/employeeApi.ts";


interface EmployeeEditProps {
    form: FormInstance<EmployeeCmd>
    onFinish: (values: EmployeeCmd) => void
}

const EmployeeEdit: React.FC<EmployeeEditProps> = ({form,onFinish}) => {

    return (
        <Form
            form={form}
            name="employeeEdit"
            onFinish={onFinish}
        >
            <Form.Item name="cnName" label="姓名" rules={[{required: true}]}>
                <Input/>
            </Form.Item>
            <Form.Item name="enName" label="英文名">
                <Input/>
            </Form.Item>
            <Form.Item name="staffNumber" label="工号" rules={[{required: true}]}>
                <Input/>
            </Form.Item>
            <Form.Item name="phone" label="手机号" rules={[{required: true}]}>
                <Input/>
            </Form.Item>
            <Form.Item name="email" label="邮箱" rules={[{required: true}]}>
                <Input/>
            </Form.Item>
            <Form.Item name="jobTitle" label="职位" rules={[{required: true}]}>
                <Input/>
            </Form.Item>
        </Form>
    );
};

export default EmployeeEdit;