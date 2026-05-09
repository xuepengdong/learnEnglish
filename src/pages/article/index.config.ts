export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '文章阅读' })
  : { navigationBarTitleText: '文章阅读' }
