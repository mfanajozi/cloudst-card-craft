import type { CardData } from '@/types';
import ApexCard from './ApexCard';
import HorizonCard from './HorizonCard';
import PureCard from './PureCard';
import EdgeCard from './EdgeCard';

interface Props {
  data: CardData;
}

export default function CardRenderer({ data }: Props) {
  switch (data.template) {
    case 'apex':
      return <ApexCard data={data} />;
    case 'horizon':
      return <HorizonCard data={data} />;
    case 'pure':
      return <PureCard data={data} />;
    case 'edge':
      return <EdgeCard data={data} />;
    default:
      return <ApexCard data={data} />;
  }
}
