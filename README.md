# Orca Lite

**Orca Lite** 是基于官方 [stablyai/orca](https://github.com/stablyai/orca) 维护的轻量化定制分支，面向个人本地终端与 AI 编程协作场景，裁剪了非必要的第三方集成、语音转写原生依赖与后台模块，以降低内存占用、包体积与构建复杂度。

- **官方仓库**：[https://github.com/stablyai/orca](https://github.com/stablyai/orca)
- **官方 README**：[https://github.com/stablyai/orca/blob/main/README.md](https://github.com/stablyai/orca/blob/main/README.md)

完整功能介绍、架构文档与官方使用说明请直接参考上方官方 README。

---

## 与官方 Orca 的主要差异

| 维度                                       | 官方 Orca (`stablyai/orca`)                                       | Orca Lite (`lite/main`)                                                                                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **产品遥测 (Telemetry)**                   | 内置产品遥测上报                                                  | **已移除**产品遥测模块及相关上报                                                                                                                                                             |
| **桌面宠物 (Desktop Pets)**                | 内置桌面宠物窗口与 preload 桥接                                   | **已移除**桌面宠物功能及相关 bridge                                                                                                                                                          |
| **GitHub / GitLab 集成与 PR**              | 内置 GitHub / GitLab 账号、PR 创建、状态刷新与任务集成            | **已移除** GitHub / GitLab 集成与 PR 创建；启动阶段不再向已移除的 tracker/PR handler 发起 IPC 请求，禁用 PR refresh 直接返回 disconnected                                                    |
| **评审提供商集成**                         | 内置 Bitbucket、Azure DevOps、Gitea 设置卡片与状态检查            | **已移除**设置页评审提供商 UI、设置搜索条目、连接引导及相关无用代码                                                                                                                          |
| **任务追踪器集成**                         | 内置 Jira、Linear 任务与设置页集成                                | **已移除** Jira / Linear CLI、设置页集成卡片及残留 `source-control` 死代码                                                                                                                   |
| **GitHub CLI 提示**                        | 首页/启动页提示安装或登录 `gh` CLI                                | **已移除** `gh` 未安装与未认证引导提示（仅保留 `Git` 检查）                                                                                                                                  |
| **语音转写 (`speech` / `transcribe-cpp`)** | 内置 `transcribe-cpp` 及 5 平台原生二进制依赖与完整语音识别子系统 | **已彻底移除** `transcribe-cpp` 依赖、打包脚本、`src/main/speech/`、`src/main/runtime/speech/`、相关 IPC/CLI 入口及 Worker 守卫配置                                                          |
| **内置浏览器 / 网页预览**                  | 默认开启                                                          | **默认关闭**（新增 `builtInBrowserEnabled` 设置项，默认值 `false`），可在 **设置 → 浏览器** 中按需开启以节省 Chromium/GPU 内存                                                               |
| **Bun AOT 运行时下载**                     | 直接使用当前应用版本号请求官方 Release                            | 自动剥离版本号中的 `-local.*` / `-lite*` 后缀，使用基础版本号匹配官方 Release 资产                                                                                                           |
| **移动端 Web 构建兼容**                    | 全量依赖 shared contracts                                         | 保留移动端 Web 构建所需的最小 shared contracts                                                                                                                                               |
| **macOS 构建与签名**                       | 官方发布流程使用 Apple Developer ID + 公证                        | 通过 `orca-lite-mac-build.yml` 在推 `lite/main` 或 `lite-v*` tag 时构建 arm64 / x64；支持使用固定自签名身份 `Orca Lite Local Signing (LITELOCAL01)`（本地与 GitHub Secrets 共用同一 `.p12`） |
| **Release 自动发布**                       | 由官方 `release-cut.yml` 手动触发并从 detached tag 发布           | 推送 `lite-v*` tag 后自动构建并创建 GitHub Release，附加 `.dmg` 与 `.zip` 安装包                                                                                                             |

---

## 代码量、包体积与内存占用对比

> 以下数据基于本地 `upstream/main` 与 `lite/main` 实测（macOS arm64），官方安装包体积与运行内存会随版本及使用场景波动。

### 代码量差异（`upstream/main..lite/main`）

| 指标           | 数值                                    |
| -------------- | --------------------------------------- |
| **涉及文件数** | **1,470 个文件**                        |
| **新增行数**   | +1,259 行                               |
| **删除行数**   | **-179,294 行**（净删约 **17.8 万行**） |

### 包体积对比（macOS arm64，同为 `1.4.323`）

| 产物                   | 官方 Orca (`v1.4.323`) | Orca Lite (`1.4.323`) | 变化                                                                 |
| ---------------------- | ---------------------- | --------------------- | -------------------------------------------------------------------- |
| `orca-macos-arm64.dmg` | **323.4 MB**           | **242 MB**            | **-81.4 MB（约 -25%）**                                              |
| `Orca-*-arm64-mac.zip` | **327.4 MB**           | **256 MB**            | **-71.4 MB（约 -22%）**                                              |
| `Orca.app`（解压后）   | —                      | **619 MB**            | 已移除 `transcribe-cpp` / `@transcribe-cpp/*` 原生依赖与大量集成代码 |

### 内存占用（macOS arm64 进程 RSS 实测）

| 进程                    | `1.4.214-lite` (22:33) | `1.4.323-lite` (00:03)  | 说明                                     |
| ----------------------- | ---------------------- | ----------------------- | ---------------------------------------- |
| **Renderer**            | 455.0 MB               | **364.2 MB** (-90.8 MB) | 主界面渲染进程                           |
| **Main**                | 357.1 MB               | 446.5 MB                | Electron 主进程                          |
| **NodeService utility** | 180.6 MB               | 179.4 MB                | Node 后台服务进程                        |
| **Helper (node)**       | 104.6 MB               | 116.5 MB / 66.9 MB      | 后台辅助进程（未切 Bun AOT）             |
| **GPU**                 | 93.5 MB                | 90.0 MB                 | Chromium GPU 进程                        |
| **agy acp**             | 287.9 MB               | 279.6 MB                | 外部 AI Agent 子进程（非 Orca 自身开销） |

> **客观说明**：被移除的集成（Bitbucket / Azure DevOps / Gitea、Jira / Linear、语音转写等）大多属于按需加载模块，删除它们主要降低**代码量、包体积与构建复杂度**；Electron 主进程 + Chromium 渲染进程 + GPU 进程约 **900 MB** 仍为固定内存底盘。

---

## 分支与版本管理

本仓库采用 **镜像分支 + Lite 主干 + Tag 发布** 的管理方式：

- **`main`**：只用于镜像同步官方 `upstream/main`，**不直接提交 Lite 定制改动**。
- **`lite/main`**：Orca Lite 的开发主干，所有定制与裁剪均在此分支进行。
- **Tag 命名**：使用 `lite-v<上游基线版本>-<修订号>`（例如 `lite-v1.4.323-2`），与官方 `vX.Y.Z` tag 彻底区分，避免拉取上游 tag 时冲突。

### 同步上游版本

仓库提供了同步脚本 [scripts/sync-upstream-lite.sh](./scripts/sync-upstream-lite.sh)，默认查找 `upstream` 上最新的稳定版 `vX.Y.Z` tag 并合并到 `lite/main`：

```bash
# 合并官方最新稳定版 tag
./scripts/sync-upstream-lite.sh

# 合并指定 tag
./scripts/sync-upstream-lite.sh v1.4.323
```

---

## 本地打包（macOS arm64）

```bash
export PATH="$HOME/.nvm/versions/node/v22.22.3/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
CSC_NAME='Orca Lite Local Signing (LITELOCAL01)' \
ORCA_COMPUTER_MACOS_SIGN_IDENTITY='Orca Lite Local Signing (LITELOCAL01)' \
ORCA_BACKGROUND_LAUNCH=1 pnpm build:mac dmg zip --arm64
```

构建产物输出在 `dist/` 目录（`dist/mac-arm64/Orca.app`、`dist/orca-macos-arm64.dmg` 及对应 `.zip`）。

### 固定签名证书

- 证书仅保存在本地 `~/.orca-lite-signing/`（**不要提交到仓库**），同时以 `base64` 编码存入 GitHub Secrets 的 `MAC_CERTS` 与 `MAC_CERTS_PASSWORD`。
- 如需让 `electron-builder` 将该自签名证书识别为有效身份，可在 macOS「钥匙串访问」中将其代码签名信任设为「始终信任」。

---

## 许可与致谢

本项目基于 [stablyai/orca](https://github.com/stablyai/orca) 进行精简与二次维护，原始设计与核心功能均归属于上游作者与贡献者。
