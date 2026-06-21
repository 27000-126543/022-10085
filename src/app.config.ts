export default defineAppConfig({
  pages: [
    'pages/today/index',
    'pages/scripts/index',
    'pages/ranking/index',
    'pages/mine/index',
    'pages/scriptDetail/index',
    'pages/checkin/index',
    'pages/qaDetail/index',
    'pages/qaPublish/index',
    'pages/review/index',
    'pages/storeRank/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '晨会话术',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#E8636B',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/today/index',
        text: '今日'
      },
      {
        pagePath: 'pages/scripts/index',
        text: '话术库'
      },
      {
        pagePath: 'pages/ranking/index',
        text: '排行'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
