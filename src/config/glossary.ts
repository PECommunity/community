export const glossaryCategories = {
  'core-concept': { label: '核心概念', description: '理解平台工程的基本思想与边界。' },
  'platform-product': { label: '平台产品', description: '平台产品、门户与内部开发者平台。' },
  'team-role': { label: '团队角色', description: '平台团队中的职责与协作方式。' },
  methodology: { label: '方法论', description: '平台即产品、Golden Path 与 Team Topologies。' },
  'user-experience': { label: '用户体验', description: '开发者体验、认知负荷与使用体验。' },
  'technical-practice': { label: '技术实践', description: '配置、基础设施与技术实施方法。' },
} as const;

export type GlossaryCategory = keyof typeof glossaryCategories;
