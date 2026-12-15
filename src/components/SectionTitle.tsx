interface SectionTitleProps {
  number: string;
  title: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ number, title }) => (
  <h2 className="section-title">
    <span className="section-number">{number}</span>
    <span>{title}</span>
  </h2>
);

export default SectionTitle;
