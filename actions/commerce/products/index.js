/**
 * Retrieval of products from Adobe Commerce
 */

import {
  AdobeCommerceHttpClient,
  resolveCommerceHttpClientParams,
} from '@adobe/aio-commerce-lib-api'

export const main = async (params) => {
  let result

  try {
    // credentials validation throws an exception if something is missing
    const client = new AdobeCommerceHttpClient(
      resolveCommerceHttpClientParams(params)
    )

    result = await client.get('products', {
      searchParams: {
        searchCriteria: '' // search criteria is always required
      }
    }).json()
  } catch (e) {
    return {
      statusCode: 500,
      body: {
        error: e.message
      }
    }
  }

  return {
    statusCode: 200,
    body: result
  }
}
