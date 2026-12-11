import { StatCardStyles } from "./styles";

interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  icon?: string;
  highlight?: boolean;
}

function StatCard({
  label,
  value,
  description,
  icon,
  highlight = false,
}: StatCardProps) {
  return (
    <StatCardStyles $highlight={highlight}>
      <div className="card-heading">
        <span>{label}</span>

        {icon && <span className="card-icon">{icon}</span>}
      </div>

      <strong className="card-value">{value}</strong>

      {description && <p className="card-description">{description}</p>}
    </StatCardStyles>
  );
}

export default StatCard;
