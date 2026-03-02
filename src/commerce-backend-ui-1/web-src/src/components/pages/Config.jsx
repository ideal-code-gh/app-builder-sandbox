import { useState } from 'react'
import { style } from '@react-spectrum/s2/style' with {type: 'macro'}

import Context from './../Context'

import {
  Button,
  ButtonGroup,
  Form,
  Tag,
  TagGroup,
  TextArea,
  TextField,
  ToastQueue,
} from '@react-spectrum/s2'

export default function Config() {
  const [platformType, setPlatformType] = useState('')
  const { configKy } = Context()

  const submitForm = async (event) => {
    event.preventDefault()

    try {
      const res = await configKy.post(
        'commerce/config-save',
        {json: Object.fromEntries(
          new FormData(event.target)
        )}
      ).json()

      if (res.error) {
        throw new Error(res.error)
      }

      ToastQueue.positive('Configuration saved successfully')
    } catch (e) {
      ToastQueue.negative(e.message)
    }
  }

  return (
    <>
      <TagGroup
        selectionMode="single"
        label="What Commerce are you running on?"
        onSelectionChange={(key) => setPlatformType(key.currentKey)}
        styles={style({marginBottom: 20})}
      >
        <Tag id="saas">SaaS = Adobe Commerce as a Cloud Service</Tag>
        <Tag id="paas">PaaS = Adobe Commerce on Premises or Cloud</Tag>
      </TagGroup>

      <Form labelPosition="side" onSubmit={submitForm}>
        {platformType &&
          <>
            <TextField
              isRequired
              name="commerce_base_url"
              label="Commerce Base URL"
              placeholder="Enter a full URL including http:// or https://"
              pattern="https?://.+"
            />
            <TextField
              name="commerce_front_url"
              label="Commerce Front URL"
              placeholder="Enter a full URL including http:// or https://"
              pattern="https?://.+"
            />
          </>
        }

        {platformType === 'saas' &&
          <>
            <TextArea
              isRequired
              name="project_config"
              label="Adobe project configuration"
              placeholder="Download your Adobe project configuration file from your worspace and paste it here."
            />
          </>
        }

        {platformType === 'paas' &&
          <>
            <TextField label="Consumer Key" name="consumer_key" isRequired />
            <TextField label="Consumer Secret" name="consumer_secret" isRequired />
            <TextField label="Access Token" name="access_token" isRequired />
            <TextField label="Access Token Secret" name="access_token_secret" isRequired />
          </>
        }

        {platformType &&
          <ButtonGroup>
            <Button type="submit" variant="primary">Save</Button>
            <Button type="reset" variant="secondary">Reset</Button>
          </ButtonGroup>
        }
      </Form>
    </>
  )
}
