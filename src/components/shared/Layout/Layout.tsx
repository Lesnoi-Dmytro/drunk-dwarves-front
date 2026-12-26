import { memo } from 'react';

import MainHeader from '@/components/shared/Layout/MainHeader/MainHeader';
import { Outlet } from 'react-router-dom';
import styles from './Layout.module.scss';

const Layout: React.FC = memo(() => {
  return (
    <div className={styles.container}>
      <MainHeader />
      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;
