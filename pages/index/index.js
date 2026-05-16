Page({
  data: {},

  handleUpload() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath;
        
        // Show loading
        wx.showLoading({
          title: '正在解析...',
          mask: true
        });

        // Convert to base64
        wx.getFileSystemManager().readFile({
          filePath: tempFilePath,
          encoding: 'base64',
          success: (base64Res) => {
            wx.hideLoading();
            // Store the image and navigate
            wx.setStorage({
              key: 'currentImage',
              data: base64Res.data,
              success: () => {
                wx.navigateTo({
                  url: '/pages/analysis/analysis'
                });
              }
            });
          },
          fail: (err) => {
            wx.hideLoading();
            wx.showToast({
              title: '读取图片失败',
              icon: 'none'
            });
          }
        });
      }
    });
  }
})
