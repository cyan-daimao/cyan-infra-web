import React, {useEffect, useState} from 'react';
import {Button, Form, Input, Modal, Space, Table, TableProps} from 'antd';
import {EmployeeCmd, listEmployees, saveEmployee} from "../../../api/employeeApi.ts";
import EmployeeEdit from "./EmployeeEdit.tsx";

interface DataType {
    key: string;
    name: string;
    age: number;
    address: string;
    tags: string[];
}

const columns: TableProps<DataType>['columns'] = [
    {
        title: 'id',
        dataIndex: 'id',
        key: 'id',
        render: (text) => <a>{text}</a>,
    },
    {
        title: '中文名',
        dataIndex: 'cnName',
        key: 'cnName',
    },
    {
        title: '工号',
        dataIndex: 'staffNumber',
        key: 'staffNumber',
    },
    {
        title: '英文名',
        dataIndex: 'enName',
        key: 'enName',
    },
    {
        title: '邮箱',
        key: 'email',
        dataIndex: 'email'
    },
    {
        title: '职位',
        key: 'jobTitle',
        dataIndex: 'jobTitle'
    },
    {
        title: '创建时间',
        key: 'createdAt',
        dataIndex: 'createdAt'
    },
    {
        title: '更新时间',
        key: 'updatedAt',
        dataIndex: 'updatedAt'
    },
    {
        title: '编辑',
        key: 'action',
        render: (_, record) => (
            <Space size="middle">
                <a>编辑</a>
                <a>删除</a>
            </Space>
        ),
    },
];


const App: React.FC = () => {
    const [data, setData] = useState([]);
    const [form] = Form.useForm();
    const [isModalOpen, setIsModalOpen] = useState(false);

    //组件挂载时调用
    useEffect(() => {
        //查询员工列表
        refreshEmployeeList()
    }, [])

    /**
     * 刷新员工列表
     */
    const refreshEmployeeList = () => {
        listEmployees().then(res => {
            console.log('员工列表已刷新:', res.data);
            setData(res.data);
        }).catch(err => {
            console.error('刷新列表失败:', err);
            // 可添加用户提示，比如 message.error('获取列表失败')
        });
    };

    /**
     * 打开对话框
     */
    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        form.submit();
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    /**
     * 提交表单
     */
    const onFinish = (values: EmployeeCmd) => {
        saveEmployee(values).then(res=>{
            if (res.code==200){
                // 提交成功后关闭弹窗
                refreshEmployeeList();
                setIsModalOpen(false);
            }
        })
    };

    return (
        <div style={{width: '100%'}}>
            <Form.Item>
                <Space>
                    <Input style={{width: '250'}} placeholder="请输入用户名或工号"/>
                    <Button type="primary">查询</Button>
                </Space>
                <Button type="primary" style={{float: 'right', marginRight: '15%'}}
                        onClick={showModal}>新建员工</Button>
            </Form.Item>
            <Table<DataType> columns={columns} dataSource={data} rowKey={"id"}/>
            <Modal
                title="编辑员工"
                closable={{'aria-label': '关闭弹窗'}}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <EmployeeEdit form={form} onFinish={onFinish}/>
            </Modal>
        </div>
    );
}

export default App;