# 欢迎来到 平台工程社区·中国  

    PECommunity ——— For Platformers !  

## 关于社区
聚集**平台工程**的**倡导者、实践者、参与者、关注者**，共创共建开放包容、创新自治、多元中立的沟通交流与协作平台。

通过**知识共享、交流协作**，持续推动平台工程在国内的实践和价值交付，并进一步分享这种实践经验，最终推动平台工程生态的**可持续发展**。

### 关注
- https://github.com/pecommunity
- https://pecommunity.cn

## 网站开发

网站采用 **Astro 7 + Fumadocs + React 19 + Tailwind CSS 4 + shadcn/ui + Magic UI**，默认输出静态站点。视觉系统为 **Platform Editorial**（中文技术杂志 × 轻量新粗野主义），规范见 `/brand`。内容统一使用 MDX 和 Astro Content Collections，文档搜索在浏览器中运行，无需后端服务。

环境要求：Node.js 22.23.4 或更高版本，pnpm 9.x。

```bash
pnpm install
pnpm dev          # http://localhost:4321
pnpm astro check  # TypeScript 与 Astro 检查
pnpm build        # 生产构建
pnpm preview      # 预览构建结果
```

其他维护命令：

```bash
pnpm generate:og  # 重新生成 1200×630 社交分享图
```

- 博客：`/blog`，仅汇总原创与翻译，避免刊物打乱实践内容信息流
- 刊物目录：`/journal`；系列与年份归档：`/journal/[series]`、`/journal/[series]/[year]`
- 知识库：`/glossary`，使用普通 Fumadocs 分类与搜索，不再使用 Flow diagram
- 实验室：`/lab`，PEMM 位于 `/lab/pemm`
- 关于页：`/about`；行为准则作为博客位于 `/articles/code-of-conduct`
- 内容 schema：`src/content.config.ts`
- 内容查询：`src/lib/content.ts`
- Fumadocs source：`src/lib/source.ts`
- SEO/Open Graph：`src/components/Seo.astro`
- 分享图：`public/og/`
- 静态搜索：`/api/search`
- RSS：博客 `/rss/blog.xml`，刊物 `/rss/journal.xml`

## 加入社区
在确保您初步了解社区以后，请参考如下步骤加入：
1. 填写表单申请个人会员 https://www.wenjuan.com/s/UZBZJvwQyMS/
2. 获邀加入社区成员微信群
3. 开通GitHub相应仓库权限

如果你希望代表企业/社区等组织加入社区，请填写 社区伙伴申请 https://www.wenjuan.com/s/A3muIzK/  ，将有专人与您单独有联络。

## 内容创作与传播
- 原创文章、分享、视频的制作及发布 
- 国外优秀内容的翻译及发布 
- 企业实践案例挖掘和分享  

## 参与社区
- 完善社区基础设施：网站，博客等：社区网站 https://pecommunity.cn；网站源码：[本仓库](https://github.com/PECommunity/community/) 
- 贡献原创或翻译内容并发布推广：请浏览[已有 Issue](https://github.com/PECommunity/community/issues) 并认领 
- 参与社区治理，基于贡献获得更高荣誉和权限：以不同形式积极参与社区贡献，积累社区声誉，获得更高荣誉
- 发起或共同组织线上/线下活动：每月度可发起线上交流活动；在你所在的城市发起线下Mini Meetup活动 

## 支持社区 
- 向其他人推荐本社区，并邀请他们关注和加入  
- 为社区建设提供域名注册与续费、网站建设与托管等基础设施支持 
- 帮助新人融入和上手参与
- 与其他开源项目、开源社区、厂商和媒体建立密切合作


## 如何开始？
1. 浏览已有 issue ，选择你可以完成的任务并通过PR来提交 
2. 创建新的 issue ，提出自己的见解和参考方案 
3. 推荐自己的文章、分享、视频等
4. 翻译他人的文章、分享、视频等
5. 分享你的实践案例、开源或开源友好的商业解决方案 

## 月度线上碰面会
社区成员每月会例行召开线上碰面会：
- 会议时间 每月第三个周三 晚 20：00，默认持续1小时
- 会议地址 腾讯会议 739-268-5451
- 会议密码 202456  

## 知识产权声明
本社区尊重原创并严格保护知识产权，采用原始作者署名的方式记录原始知识产权；对于翻译作品必须获得书面许可后翻译并按许可中的约定控制传播范围。 

## 行为准则
[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
