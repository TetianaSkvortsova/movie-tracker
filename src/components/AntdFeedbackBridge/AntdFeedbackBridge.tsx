import { App as AntdApp } from 'antd';
import type { NotificationInstance } from 'antd/es/notification/interface';

export let notificationApi: NotificationInstance;

export const AntdFeedbackBridge = () => {
    const { notification } = AntdApp.useApp();
    notificationApi = notification;
    return null;
};