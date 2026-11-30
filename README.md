# 实习向导日记

纯静态网页游戏，可在本地或 GitHub Pages 运行。

## 本地运行

在项目目录执行：

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 http://127.0.0.1:8000/ 。

## GitHub Pages

在仓库 Settings → Pages 中选择 Deploy from a branch，分支选择 `main`，目录选择 `/ (root)`，保存。

预计网址：https://tomoakilupin.github.io/guide_diary/

## 存档

游戏进度保存在当前浏览器的 localStorage 中，不会通过 GitHub 账号跨设备同步。清除网站数据或重新开局会删除当前进度。

## 当前调整

- 新开局积分 500,000，实习期 365 天。
- 哨兵突破要求：完全净化至少 5 次、信任度 100、向导等级大于等于哨兵；不检查受伤状态。
- 支持多人结契，每位伴侣独立提供每日积分，支持多人结局。

## 验证

```sh
node --check data.js
node verify-bonds.cjs
```

本项目由原站静态镜像修改而来，保留文件中的原站出处；原作素材及内容权利归其原作者所有。
