// 返佣数据接口
export interface RebateData {
  address: string;
  amount: number;
  currency: string;
  status: 'Claimed' | 'Unclaimed';
  lastUpdated: string;
}

// 邀请信息接口
export interface InvitationInfo {
  inviteLink: string;
  inviteCode: string;
}

// API 响应接口
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// 组件 Props 接口
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'elevated' | 'inset';
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}