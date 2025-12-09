import { Button, Typography } from '@mui/material';
import { useAtom } from 'jotai';
import { useGlobal } from 'qapp-core';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { EnumTheme, themeAtom } from './state/global/system';

function App() {
  const { auth } = useGlobal();
  const { t } = useTranslation(['core']);
  const navigate = useNavigate();

  // retrieve the theme 'light' or 'dark'
  const [theme] = useAtom(themeAtom);

  return (
    <>
      <Typography>
        {t('core:welcome', { postProcess: 'capitalizeAll' })} {auth?.name}
      </Typography>

      <Typography>
        {t('core:using_theme', { postProcess: 'capitalizeFirstChar' })}{' '}
        {theme === EnumTheme.DARK ? 'Dark' : 'Light'}
      </Typography>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <Button variant="contained" onClick={() => navigate('/publish')}>
          Publish
        </Button>
        <Button variant="contained" onClick={() => navigate('/list')}>
          List
        </Button>
      </div>
    </>
  );
}

export default App;
