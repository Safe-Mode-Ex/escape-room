type PageTitleProps = {
  subtitle: string;
  title: string;
  className?: string;
};

function PageTitle({subtitle, title, className}: PageTitleProps) {
  const classNames = ['page-content__title-wrapper', className ?? ''].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <h1 className="subtitle page-content__subtitle">{subtitle}</h1>
      <h2 className="title title--size-m page-content__title">{title}</h2>
    </div>
  );
}

export default PageTitle;
