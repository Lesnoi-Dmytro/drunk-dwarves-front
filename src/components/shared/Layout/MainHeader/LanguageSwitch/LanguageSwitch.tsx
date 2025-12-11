import { options } from '@/components/shared/Layout/MainHeader/LanguageSwitch/helpers';
import { Select } from '@radix-ui/themes';
import { useTranslation } from 'react-i18next';
import styles from './LanguageSwitch.module.scss';

const LanguageSwitch: React.FC = () => {
  const { i18n } = useTranslation();

  return (
    <Select.Root value={i18n.language} onValueChange={(value) => i18n.changeLanguage(value)}>
      <Select.Trigger className={styles.container} />
      <Select.Content position="popper">
        {options.map((option) => (
          <Select.Item key={option.value} value={option.value}>
            {option.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
};

export default LanguageSwitch;
