#!/usr/bin/env bash
set -euo pipefail

TARGETS=(
  "https://platform.openai.com/docs/models"
  "https://example.com"
)

probe_proxy() {
  local url="$1"
  local out
  out=$(curl -I -sS --max-time 15 "$url" 2>&1 || true)
  if grep -q 'HTTP/1.1 403 Forbidden' <<<"$out"; then
    echo "403"
  elif grep -q 'CONNECT tunnel failed' <<<"$out"; then
    echo "CONNECT_FAILED"
  elif grep -q '^HTTP/' <<<"$out"; then
    echo "HTTP_OK"
  else
    echo "UNREACHABLE"
  fi
}

probe_direct() {
  local url="$1"
  local out
  out=$(curl --noproxy '*' -I -sS --max-time 15 "$url" 2>&1 || true)
  if grep -q '^HTTP/' <<<"$out"; then
    echo "HTTP_OK"
  else
    echo "UNREACHABLE"
  fi
}

echo "[diag] http_proxy=${http_proxy:-<unset>}"
echo "[diag] https_proxy=${https_proxy:-<unset>}"

blocked=0
for t in "${TARGETS[@]}"; do
  via_proxy=$(probe_proxy "$t")
  direct=$(probe_direct "$t")
  echo "[diag] $t -> proxy:$via_proxy direct:$direct"

  if [[ "$via_proxy" == "403" || "$via_proxy" == "CONNECT_FAILED" ]]; then
    blocked=1
  fi
done

if [[ "$blocked" -eq 1 ]]; then
  cat <<'MSG'

[fix] 检测到代理层拦截（403 / CONNECT failed）。

可执行修复路径：
1) 若环境支持直连外网：
   unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY all_proxy
2) 若直连不可用（direct: UNREACHABLE）：
   需要在网关/代理侧放行 443 CONNECT（例如 platform.openai.com, api.openai.com, github.com）。
3) 若仅需本地服务访问，添加 NO_PROXY：
   export NO_PROXY="localhost,127.0.0.1,::1,<internal-domain>"

说明：应用层无法绕过网关策略；需调整代理策略或网络出口规则。
MSG
else
  echo "[ok] 未发现代理拦截。"
fi
