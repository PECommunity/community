export const siteConfig = {
  name: '平台工程社区',
  shortName: 'PECommunity',
  slogan: 'For Platformers!',
  description: '中立的、非商业目的、以开放协作为中心的中文平台工程社区。连接实践者，分享知识，共建可持续发展的平台工程生态。',
  url: 'https://pecommunity.cn',
  github: 'https://github.com/PECommunity/community',
  joinUrl: 'https://www.wenjuan.com/s/UZBZJvwQyMS/',
  partnerUrl: 'https://www.wenjuan.com/s/A3muIzK/',
  defaultOgImage: '/og/default.png',
} as const;

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.url).toString();
}
