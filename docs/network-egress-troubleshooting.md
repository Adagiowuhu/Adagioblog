# Network Egress Troubleshooting（403 CONNECT 被拦截）

当 `curl https://...` 返回 `HTTP/1.1 403 Forbidden` 且 `server: envoy` 时，通常是代理层拒绝了外网 CONNECT 隧道。

## 现象
- 任意外站（OpenAI、GitHub、Example）都返回 403。
- 直连（`--noproxy '*'`）通常是 000 或连接失败。

## 原因
- 环境强制通过 `http://proxy:8080` 出网。
- 代理策略未放行目标域名/端口，或该环境被配置为禁止公网访问。

## 排查与修复步骤
1. 查看代理环境变量：
   ```bash
   env | rg -i 'proxy|no_proxy'
   ```
2. 运行诊断脚本：
   ```bash
   ./scripts/fix-network-proxy.sh
   ```
3. 若支持直连，临时取消代理：
   ```bash
   unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY all_proxy
   ```
4. 若不支持直连：
   - 联系网络管理员放行：`platform.openai.com`、`api.openai.com`、`github.com` 的 443 CONNECT。
   - 或提供允许出网的代理凭据/策略。

## 结论
应用代码无法修复被代理网关拦截的问题；需要网络侧策略变更。
