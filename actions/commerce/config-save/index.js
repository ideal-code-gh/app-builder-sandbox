import {
  AdobeCommerceHttpClient,
  resolveCommerceHttpClientParams,
} from '@adobe/aio-commerce-lib-api'

export const main = async (params) => {
  try {
    let project, ims = {}

    if (params['project_config']) {
      try {
        project = JSON.parse(params['project_config']).project
        ims = project?.workspace?.details?.credentials[0]?.oauth_server_to_server
      } catch (e) {
        throw new Error('Invalid project configuration')
      }
    }

    try {
      const client = new AdobeCommerceHttpClient(
        resolveCommerceHttpClientParams({
          AIO_COMMERCE_API_BASE_URL: params['commerce_base_url'],

          AIO_COMMERCE_AUTH_IMS_CLIENT_ID: ims?.client_id,
          AIO_COMMERCE_AUTH_IMS_CLIENT_SECRETS: ims?.client_secrets,
          AIO_COMMERCE_AUTH_IMS_TECHNICAL_ACCOUNT_EMAIL: ims?.technical_account_email,
          AIO_COMMERCE_AUTH_IMS_TECHNICAL_ACCOUNT_ID: ims?.technical_account_id,
          AIO_COMMERCE_AUTH_IMS_SCOPES: ims?.scopes,
          AIO_COMMERCE_AUTH_IMS_ORG_ID: project?.org?.ims_org_id,

          AIO_COMMERCE_AUTH_INTEGRATION_CONSUMER_KEY: params['consumer_key'],
          AIO_COMMERCE_AUTH_INTEGRATION_CONSUMER_SECRET: params['consumer_secret'],
          AIO_COMMERCE_AUTH_INTEGRATION_ACCESS_TOKEN: params['access_token'],
          AIO_COMMERCE_AUTH_INTEGRATION_ACCESS_TOKEN_SECRET: params['access_token_secret']
        })
      )

      // test query to verify credentials
      await client.get('store/storeViews').json()
    } catch (e) {
      throw new Error('Cannot connect to Adobe Commerce: ' + e.message)
    }
  } catch (e) {
    return {
      statusCode: 200,
      body: {
        error: e.message,
      }
    }
  }

  return {
    statusCode: 200,
  }
}
