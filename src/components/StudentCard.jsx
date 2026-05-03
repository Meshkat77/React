import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

const StudentCard = ({ name, id, avatar, gpa, major, courses }) => {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <StatBadge label="GPA" value={gpa} />

      <div>
        {courses.map((c, i) => (
          <CourseTag key={i} courseName={c.name} color={c.color} />
        ))}
      </div>
    </div>
  );
};

StudentCard.propTypes = {
  name: PropTypes.string,
  id: PropTypes.string,
  avatar: PropTypes.string,
  gpa: PropTypes.number,
  major: PropTypes.string,
  courses: PropTypes.array,
};

export default StudentCard;