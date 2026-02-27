import { useState } from 'react'
import { style } from '@react-spectrum/s2/style' with {type: 'macro'}

import {
  Button,
  ButtonGroup,
  Form,
  Tag,
  TagGroup,
  TextArea,
  TextField,
} from '@react-spectrum/s2'

export default function Config() {
  const [platformType, setPlatformType] = useState('')

  const submitForm = (formData) => {
    console.log(formData)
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

      <Form labelPosition="side" action={submitForm}>
        {platformType &&
          <>
            <TextField label="Commerce Base URL" isRequired />
            <TextField label="Commerce Front URL" />
          </>
        }

        {platformType === 'saas' &&
          <>
            <TextArea
              isRequired
              label="Adobe project configuration"
              placeholder="Download your Adobe project configuration file from your worspace and paste it here."
            />
          </>
        }

        {platformType === 'paas' &&
          <>
            <TextField label="Consumer Key" isRequired />
            <TextField label="Consumer Secret" isRequired />
            <TextField label="Access Token" isRequired />
            <TextField label="Access Token Secret" isRequired />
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
