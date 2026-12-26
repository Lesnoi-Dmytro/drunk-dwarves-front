import D4Icon from '@/assets/icons/d4.svg?react';
import D6Icon from '@/assets/icons/d6.svg?react';
import D8Icon from '@/assets/icons/d8.svg?react';
import D10Icon from '@/assets/icons/d10.svg?react';
import D12Icon from '@/assets/icons/d12.svg?react';
import D20Icon from '@/assets/icons/die.svg?react';
// import D20Icon from '@/assets/icons/d20.svg?react';
import D100Icon from '@/assets/icons/d100.svg?react';
import DiceUnkownIcon from '@/assets/icons/dice-unknown.svg?react';
import { BaseDieType } from '@/types/shared/dice/DiceType';

interface Props {
  type: string;
  className?: string;
}

const DieTypeIcon: React.FC<Props> = ({ type, className }) => {
  switch (type) {
    case BaseDieType.D4:
      return <D4Icon className={className} />;
    case BaseDieType.D6:
      return <D6Icon className={className} />;
    case BaseDieType.D8:
      return <D8Icon className={className} />;
    case BaseDieType.D10:
      return <D10Icon className={className} />;
    case BaseDieType.D12:
      return <D12Icon className={className} />;
    case BaseDieType.D20:
      return <D20Icon className={className} />;
    case BaseDieType.D100:
      return <D100Icon className={className} />;
    default:
      return <DiceUnkownIcon className={className} />;
  }
};

export { DieTypeIcon };
