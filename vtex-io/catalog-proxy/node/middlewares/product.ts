export async function product(ctx: Context, next: () => Promise<void>) {
  const params = ctx.vtex.params as { code?: string }
  const code = params.code?.toString()

  if (!code) {
    ctx.status = 400
    ctx.body = { error: 'Missing :code parameter' }
    await next()
    return
  }

  const {
    clients: { catalog },
  } = ctx

  // Devuelve los detalles del SKU desde la Catalog API.
  const data = await catalog.getSkuById(code)

  ctx.status = 200
  ctx.body = data

  await next()
}

