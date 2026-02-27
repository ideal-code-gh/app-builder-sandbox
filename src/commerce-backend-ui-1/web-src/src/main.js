import App from './components/App.jsx'
import { attach } from '@adobe/uix-guest'

attach({
  id: 'my-awesome-app',
}).then(async (guest) => {
  App({
    runtimeNamespace: process.env.AIO_runtime_namespace,
    imsOrgId: guest?.sharedContext?.get('imsOrgId'),
    imsToken: guest?.sharedContext?.get('imsToken'),
  })
})
