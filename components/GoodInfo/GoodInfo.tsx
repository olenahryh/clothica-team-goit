import { Good } from '@/types/good';
import css from './GoodInfo.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function GoodInfo({ good }: { good: Good }) {
  const rating =
    good.feedbacks && good.feedbacks.length > 0
      ? (
          good.feedbacks.reduce((sum, f) => sum + f.rate, 0) /
          good.feedbacks.length
        ).toFixed(1)
      : 0;

  const comments = good.feedbacks?.length ?? 0;
  return (
    <li className={css.card}>
      <Image
        src={good.image}
        alt={good.name}
        width={304}
        height={375}
        className={css.image}
      />
      <div className={css.info}>
        <p className={css.title}>{`${good.name} Clothica`}</p>

        <div className={css.meta}>
          <div className={css.rating}>
            <svg width="16" height="16">
              <use href="/sprite.svg#star-filled" />
            </svg>
            <span>{rating}</span>
          </div>
          <div className={css.comments}>
            <svg width="16" height="16">
              <use href="/sprite.svg#star-filled" />
            </svg>
            <span>{comments}</span>
          </div>
        </div>

        <p className={css.price}>
          {good.price.value} {good.price.currency}
        </p>
      </div>
      <Link href={`/goods/${good._id}`} className={`${css.btn} btn-secondary`}>
        Детальніше
      </Link>
    </li>
  );
}
