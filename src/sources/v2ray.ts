import type { SourceGetter } from '../model'
import dayjs from "dayjs"

const _: SourceGetter = async () => {
  const now = dayjs().add(1, 'day')
  for (let index = 0; index < 3; index++) {
    const filename = now.clone().add(-1, 'day').format('YYYYMMDD')
    const source = `https://raw.githubusercontent.com/free-nodes/v2rayfree/refs/heads/main/v${filename}`
    const b64 = await (await Bun.fetch(source, { method: 'GET' })).text()
    const text = new TextDecoder().decode(Uint8Array.fromBase64(b64))

    return text.split('\n')
  }
  throw new Error('no available nodes')
}

export default _