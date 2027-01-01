type PageTitleProps = {
  subtitle: string;
  title: string;
  className?: string;
  subtitleClassName?: string;
  titleClassName?: string;
  titleTag?: 'h2' | 'p';
};

function PageTitle({
  subtitle,
  title,
  className,
  subtitleClassName,
  titleClassName,
  titleTag = 'h2',
}: PageTitleProps) {
  const classNames = ['page-content__title-wrapper', className ?? ''].filter(Boolean).join(' ');
  const subtitleClassNames = ['subtitle', 'page-content__subtitle', subtitleClassName ?? ''].filter(Boolean).join(' ');
  const titleClassNames = ['title', 'title--size-m', 'page-content__title', titleClassName ?? ''].filter(Boolean).join(' ');
  const TitleTag = titleTag;

  return (
    <div className={classNames}>
      <h1 className={subtitleClassNames}>{subtitle}</h1>
      <TitleTag className={titleClassNames}>{title}</TitleTag>
    </div>
  );
}

export default PageTitle;
