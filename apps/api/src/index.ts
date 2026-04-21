import { buildApp } from './app'

const port = Number(process.env.PORT) || 3002

async function main() {
  const app = await buildApp()

  await app.listen({ port, host: '0.0.0.0' })

  console.log(`API rodando em http://localhost:${port}`)
}

main()
