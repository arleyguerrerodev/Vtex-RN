import type { ClientsConfig, ServiceContext } from '@vtex/api'
import { Service, method } from '@vtex/api'

import { Clients } from './clients'
import { product } from './middlewares/product'

declare global {
  type Context = ServiceContext
}

const clients: ClientsConfig = {
  implementation: Clients,
  // Opciones por defecto para inicializar los clients del app.
  // Esto evita el error TS2741 de tipado en `ClientsConfig`.
  options: {
    default: {
      retries: 2,
      timeout: 800,
    },
  },
}

export default new Service({
  clients,
  routes: {
    product: method({
      GET: product,
    }),
  },
})

