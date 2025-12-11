import styles from './GamesList.module.scss';

const GamesList: React.FC = () => {
  // const { t } = useTranslation();

  return (
    <div className={styles.container}>
      {/* <div className={styles.searchContainer}>
        <Input
          placeholder={`${t('search')}...`}
          className={styles.search}
          endAdornment={
            <SearchIcon className={styles.icon} onClick={() => console.log('Search clicked')} />
          }
        />
      </div>
      <DiceRoller />
      <div className={styles.projectsContainer}>
        <Card className={styles.projectCard}>Test</Card>
        <Card className={styles.projectCard}>Test</Card>
        <Card className={styles.projectCard}>Test</Card>
        <Card className={styles.projectCard}>Test</Card>
        <Card className={styles.projectCard}>Test</Card>
      </div> */}
    </div>
  );
};

export default GamesList;
