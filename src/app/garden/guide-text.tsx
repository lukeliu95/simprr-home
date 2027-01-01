// 在窄栏中保留完整的种植术语和数字范围。
export function GuideText({ children }: { children: string }) {
  const parts = children.split(/(\d+–\d+ (?:天|小时)|无土水培|芽苗菜|散射光|直射光|大箱|厨余再生)/)
  return parts.map((part, index) => index % 2
    ? <span className="garden-term" key={index}>{part}</span>
    : part)
}
