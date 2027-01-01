type IconProps = {
  name: string;
  width: number;
  height: number;
  className?: string;
};

function Icon({name, width, height, className}: IconProps) {
  return (
    <svg className={className} width={width} height={height} aria-hidden="true" data-testid={`icon-${name}`}>
      <use xlinkHref={`#${name}`} />
    </svg>
  );
}

export default Icon;
