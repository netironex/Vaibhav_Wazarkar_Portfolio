export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const clsx = (...args) => {
  return args.flat().filter(Boolean).join(' ');
};
