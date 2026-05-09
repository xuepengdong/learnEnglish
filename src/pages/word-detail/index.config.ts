export default typeof definePageConfig === 'function'
  ? definePageConfig({ navigationBarTitleText: '单词详情' })
  : { navigationBarTitleText: '单词详情' }
