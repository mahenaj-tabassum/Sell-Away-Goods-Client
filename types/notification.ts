export type AppNotification = {
  _id: string;
  type?: string;
  title: string;
  message?: string;
  link?: string | null;
  isRead: boolean;
  createdAt: string;
};
