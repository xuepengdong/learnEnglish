export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/clock/index',
    'pages/learn/index',
    'pages/ranking/index',
    'pages/profile/index',
    'pages/word-detail/index',
    'pages/article/index',
    'pages/report/index',
    'pages/achievement/index',
    'pages/settings/index',
    'pages/admin/index',
    'pages/admin/users/index',
    'pages/admin/content/index',
    'pages/admin/dashboard/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#F8FAFC',
    navigationBarTitleText: '英语学习打卡',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#6B7280',
    selectedColor: '#FF8C42',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: './assets/tabbar/calendar-days.png',
        selectedIconPath: './assets/tabbar/calendar-days-active.png'
      },
      {
        pagePath: 'pages/clock/index',
        text: '打卡',
        iconPath: './assets/tabbar/clock.png',
        selectedIconPath: './assets/tabbar/clock-active.png'
      },
      {
        pagePath: 'pages/learn/index',
        text: '学习',
        iconPath: './assets/tabbar/learn.png',
        selectedIconPath: './assets/tabbar/learn-active.png'
      },
      {
        pagePath: 'pages/ranking/index',
        text: '排行',
        iconPath: './assets/tabbar/trophy.png',
        selectedIconPath: './assets/tabbar/trophy-active.png'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: './assets/tabbar/user.png',
        selectedIconPath: './assets/tabbar/user-active.png'
      }
    ]
  }
})
