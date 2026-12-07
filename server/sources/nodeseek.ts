interface HotBoard {
  list: { url: string, title: string }[]
}

const hottest = defineSource(async () => {
  const board = await myFetch<HotBoard>("https://uapis.cn/api/v1/misc/hotboard?type=nodeseek-hot")
  const items = (board.list ?? [])
    .filter(item => item.title && /^https:\/\/(?:www\.)?nodeseek\.com\/post-/.test(item.url))
    .map(({ url, title }) => ({ id: url, url, title }))
  if (!items.length) throw new Error("NodeSeek 热门榜暂无数据")
  return items
})

export default defineSource({ "nodeseek-hottest": hottest })
