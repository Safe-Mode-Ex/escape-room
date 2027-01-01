type SubtitleTagName = 'h1' | 'p';
type TitleTagName = 'h1' | 'h2' | 'p';

type PageTitleProps = {
  subtitle?: string;
  title: string;
  className?: string;
  subtitleClassName?: string;
  titleClassName?: string;
  subtitleTag?: SubtitleTagName;
  titleTag?: TitleTagName;
};

function PageTitle({
  subtitle,
  title,
  className,
  subtitleClassName,
  titleClassName,
  subtitleTag = 'h1',
  titleTag,
}: PageTitleProps) {
  const classNames = ['page-content__title-wrapper', className ?? ''].filter(Boolean).join(' ');
  const subtitleClassNames = ['subtitle', 'page-content__subtitle', subtitleClassName ?? ''].filter(Boolean).join(' ');
  const titleClassNames = ['title', 'title--size-m', 'page-content__title', titleClassName ?? ''].filter(Boolean).join(' ');
  const SubtitleTag: SubtitleTagName = subtitleTag;
  const TitleTag: TitleTagName = subtitle ? (titleTag ?? 'h2') : 'h1';

  return (
    <div className={classNames}>
      {subtitle ? (
        <>
          <SubtitleTag className={subtitleClassNames}>{subtitle}</SubtitleTag>
          <TitleTag className={titleClassNames}>{title}</TitleTag>
        </>
      ) : (
        <TitleTag className={titleClassNames}>{title}</TitleTag>
      )}
    </div>
  );
}

export default PageTitle;
