const api = require('../../utils/api.js');

Page({
  data: {
    imagePath: '',
    result: '',
    isLoading: true,
    error: ''
  },

  onLoad() {
    this.initAnalysis();
  },

  initAnalysis() {
    const base64Data = wx.getStorageSync('currentImage');
    if (base64Data) {
      this.setData({ 
        imagePath: base64Data,
        isLoading: true,
        error: ''
      });
      this.performAnalysis(base64Data);
    } else {
      this.setData({ 
        isLoading: false,
        error: '未找到待分析的图片' 
      });
    }
  },

  async performAnalysis(base64) {
    try {
      const result = await api.requestAnalysis(base64);
      this.setData({
        result,
        isLoading: false
      });
    } catch (err) {
      console.error('Analysis Error:', err);
      this.setData({
        error: err.message || '分析请求失败',
        isLoading: false
      });
    }
  },

  handleBack() {
    wx.navigateBack();
  },

  handleRetry() {
    this.initAnalysis();
  }
})
