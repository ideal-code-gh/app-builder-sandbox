import {
  useNavigate,
  useLocation,
} from 'react-router-dom'

import {
  Button,
  Text,
} from '@react-spectrum/s2'

import SettingsIcon from '@react-spectrum/s2/icons/Settings'
import ChevronRightIcon from '@react-spectrum/s2/icons/ChevronRight'

export default function Nav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div style={{
      gap: 10,
      display: 'flex',
      justifyContent: 'right',
    }}>
      <Button
        variant="secondary"
        onPress={() => navigate('/config')}>
        <SettingsIcon />
        <Text>Configuration</Text>
      </Button>

      {location.pathname === '/config' &&
        <Button
          variant="secondary"
          onPress={() => navigate('/')}>
          <Text>Back</Text>
          <ChevronRightIcon />
        </Button>
      }
    </div>
  )
}
