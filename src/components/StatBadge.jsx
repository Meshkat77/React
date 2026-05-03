import PropTypes from "prop-types";

const StatBadge = ({ label, value }) => {
  return (
    <div className="badge">
      <strong>{label}:</strong> {value}
    </div>
  );
};

StatBadge.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default StatBadge;