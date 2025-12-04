interface ButtonProps {
  label: string,
  icon: React.ReactNode,
  classButton?: string,
}

const Button = ({ label='', icon, classButton }: ButtonProps) => {
  return (
    <>
      <button className={`flex items-center space-x-2 px-5 py-2 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md shadow-[var(--color-brand-primary)]/30 bg-[var(--color-brand-primary)] text-[var(--color-text-light)] hover:bg-(--color-brand-primary-hover) ${classButton}`}>
        {icon && <div className="text-lg">{icon}</div>}
        {label && <span className="font-medium">{label}</span>}
      </button>
    </>
  );
};

export default Button;
