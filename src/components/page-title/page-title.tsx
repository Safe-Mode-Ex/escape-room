import classNames from 'classnames';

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
  const wrapperClassNames = classNames('page-content__title-wrapper', className);
  const titleClassNames = classNames('title', 'title--size-m', 'page-content__title', titleClassName);
  const SubtitleTag: SubtitleTagName = subtitleTag;
  const TitleTag: TitleTagName = subtitle ? (titleTag ?? 'h2') : 'h1';

  return (
    <div className={wrapperClassNames} data-testid="page-title">
      {subtitle ? (
        <>
          <SubtitleTag className={classNames('subtitle', 'page-content__subtitle', subtitleClassName)}>{subtitle}</SubtitleTag>
          <TitleTag className={titleClassNames}>{title}</TitleTag>
        </>
      ) : (
        <TitleTag className={titleClassNames}>{title}</TitleTag>
      )}
    </div>
  );
}

export default PageTitle;
