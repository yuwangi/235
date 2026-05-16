const app = getApp();

const requestAnalysis = (imageBase64) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${app.globalData.apiUrl}/v1/chat/completions`,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${app.globalData.apiKey}`
      },
      data: {
        model: app.globalData.model,
        messages: [
          {
            role: 'system',
            content: '你是一位资深的教育专家，擅长分析学生的考试卷。请分析用户上传的试卷图片，指出错误所在，解释原因，并给出学习建议和同类错题补强建议。请用清晰的 Markdown 格式输出。'
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: '请帮我分析这张试卷：'
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`
                }
              }
            ]
          }
        ],
        stream: false
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data.choices[0].message.content);
        } else {
          reject(new Error(res.data.error ? res.data.error.message : 'API Request Failed'));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
};

module.exports = {
  requestAnalysis
};
