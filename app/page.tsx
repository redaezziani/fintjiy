import Base from '@/components/layout/base';
import Header from '@/components/web/header';
import { useTranslations } from 'next-intl';
import { IconSearch } from '@tabler/icons-react';
export default function Home() {
  const t = useTranslations('HomePage');

  const keywords = [
    'صيدلية',
    'محطة طوبيس',
    'طاكسي',
    'سوبرمارشي',
    'مستشفى',
    'محطة بنزين',
  ];

  return (
    <Base>
      <Header />
      <main className="flex w-full max-w-7xl px-4 flex-col gap-4 justify-center items-center text-center py-12">
        <h1 className="text-7xl  font-bold text-primary tracking-tight">
          {t('title')}
        </h1>

        <div className="flex flex-col text-center justify-center items-center gap-1">
          <h2 className="text-xl max-w-xl font-semibold leading-snug text-muted-foreground">
            {t('intro')}
          </h2>

          <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
            {t('description')}
          </p>
        </div>

        <section className="flex  mt-5 flex-col max-w-2xl w-full rounded border border-input">
          <span className="flex justify-between items-center p-2 w-full h-10 border-b border-input border-dashed">
            <input
              className="w-[90%] bg-transparent outline-none  placeholder:text-muted-foreground/70"
              placeholder={t('searchSection.inputPlaceholder')}
            />
            <IconSearch
              className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              size={20}
            />
          </span>
          <div className="p-2 flex w-full justify-start items-start flex-col gap-1">
            <p className=" text-lg text-primary">
              {t('searchSection.keywords')}
            </p>
            <div className="flex flex-wrap gap-2">
              {keywords.map((k, i) => {
                return (
                  <span
                    className=" border bg-muted-foreground/5 text-muted-foreground/90 border-border rounded-full px-3"
                    key={`${k}-${i}`}
                  >
                    {k}
                  </span>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </Base>
  );
}
