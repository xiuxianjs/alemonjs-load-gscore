// 外部文本统一使用半角 /，不把管理指令重复转发给 GsCore。
export const adminCommand = /^\/gs/i
export const ownerCommand = /^\/我是主人\s*$/
export const forwardedCommand = /^\/(?!gs|我是主人\s*$)\S/i

export function coreText(input: string, prefix: () => string) {
  if (input === '/重置网页控制台密码') return prefix() + input.slice(1)
  return input.replace(/^\/确认码\s+([a-zA-Z0-9]+)$/, '$1')
}
