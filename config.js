// 商城部署配置：API 部署后把 API_BASE 改成订单 API 域名（无尾斜杠），再重新部署。
// 留空时下单按钮只提示通道开通中，绝不生成假订单号。
// 收款码：店号收款码图片放好后填 WECHAT_QR_URL / ALIPAY_QR_URL；
// 留空时付款区不展示二维码。
window.SHOP_CONFIG = {
  API_BASE: "https://thorough-victory-production.up.railway.app",
  WECHAT_QR_URL: "pay-qr-baoku.png",
  ALIPAY_QR_URL: ""
};
