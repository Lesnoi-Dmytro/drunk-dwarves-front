import SearchIcon from '@/assets/icons/search.svg?react';
import { Input } from '@/components/shared/ui/Input/Input';
import styles from './GamesList.module.scss';
import { useTranslation } from 'react-i18next';

const GamesList: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <Input
          placeholder={`${t('search')}...`}
          aria-label={t('search')}
          className={styles.search}
          leftSlot={<SearchIcon />}
        />
      </div>
      <div className={styles.projectsContainer}>
        <div className={styles.projectCard}>Test</div>
        <div className={styles.projectCard}>Test</div>
        <div className={styles.projectCard}>Test</div>
        <div className={styles.projectCard}>Test</div>
        <div className={styles.projectCard}>Test</div>
      </div>
    </div>
  );
};

export default GamesList;
