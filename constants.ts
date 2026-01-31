
import { Trip, User, PackingItem } from './types';

export const COLORS = {
  primary: '#6366f1', // 靛藍
  secondary: '#10b981', // 翠綠
  accent: '#f59e0b', // 琥珀
  danger: '#ef4444', // 烈紅
  neutral: '#64748b' // 板岩
};

export const MOCK_USERS: User[] = [
  { id: '1', name: '你', avatar: 'https://picsum.photos/seed/user1/100/100', isEditing: false },
  { id: '2', name: '小明', avatar: 'https://picsum.photos/seed/user2/100/100', isEditing: true },
  { id: '3', name: '阿花', avatar: 'https://picsum.photos/seed/user3/100/100', isEditing: false },
];

export const MOCK_TRIP: Trip = {
  id: 'trip-1',
  title: '日本春季櫻花之旅',
  destination: '東京 & 京都',
  startDate: '2024-04-10',
  endDate: '2024-04-15',
  collaborators: MOCK_USERS,
  days: [
    {
      id: 'day-1',
      date: '2024-04-10',
      locations: [
        {
          id: 'loc-1',
          name: '新宿御苑',
          lat: 35.6852,
          lng: 139.7101,
          time: '10:00',
          duration: '2小時',
          transport: 'walk',
          note: '著名的賞櫻景點。門票：500 日圓。記得帶野餐墊。',
          weather: { temp: 18, condition: '晴天', icon: 'fa-sun' }
        },
        {
          id: 'loc-2',
          name: '明治神宮',
          lat: 35.6764,
          lng: 139.6993,
          time: '13:00',
          duration: '1.5小時',
          transport: 'car',
          note: '參拜前記得先洗手。建議穿著好走的鞋子。',
          weather: { temp: 20, condition: '多雲時晴', icon: 'fa-cloud-sun' }
        },
        {
          id: 'loc-3',
          name: '澀谷十字路口',
          lat: 35.6595,
          lng: 139.7005,
          time: '15:30',
          duration: '1小時',
          transport: 'walk',
          note: '星巴克二樓是拍攝路口人潮的最佳位置。',
          weather: { temp: 19, condition: '晴天', icon: 'fa-sun' }
        }
      ]
    },
    {
      id: 'day-2',
      date: '2024-04-11',
      locations: []
    }
  ]
};

export const MOCK_PACKING_LIST: PackingItem[] = [
  { id: 'p1', name: '護照', packed: true, category: '必備物品' },
  { id: 'p2', name: '萬用轉接頭', packed: false, category: '電子設備' },
  { id: 'p3', name: '防曬乳', packed: false, category: '個人護理' },
];
