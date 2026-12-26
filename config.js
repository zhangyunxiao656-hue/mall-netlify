// 商城部署配置：API 部署后把 API_BASE 改成订单 API 域名（无尾斜杠），再重新部署。
// 留空时下单按钮只提示通道开通中，绝不生成假订单号。
// 收款码：微信/支付宝商户码（2026-12-26 换上，个人码已撤）。
window.SHOP_CONFIG = {
  API_BASE: "https://thorough-victory-production.up.railway.app",
  WECHAT_QR_URL: "pay-wechat-merchant.png",
  ALIPAY_QR_URL: "pay-alipay-merchant.png"
};
