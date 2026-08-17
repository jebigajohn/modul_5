export const filterItems = (
  items: { id: number; name: string }[],
  filter: string
) => {
  return items.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  )
}
