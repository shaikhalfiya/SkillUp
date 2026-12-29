import React, { useState } from "react";
import "./App.css";

const courses = [
  { name: "UI/UX Design", price: "Free", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=600" },
  { name: "Web Development", price: "₹499", duration: "8 Weeks", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600" },
  { name: "Python Basics", price: "Free", duration: "5 Weeks", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600" },
  { name: "Data Analytics", price: "₹699", duration: "7 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600" },
  { name: "Communication Skills", price: "Free", duration: "4 Weeks", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600" },
  { name: "Digital Marketing", price: "₹499", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600" }
];

function App() {
  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(courses[0]);
  const [email, setEmail] = useState("");

  const openCourse = (course) => {
    setSelected(course);
    setPage("Details");
  };

  return (
    <div className="app">
      <nav>
        <h2>🎓 SkillUP</h2>
        <div className="nav-links">
          {["Home", "Courses", "My Learning", "Certificate", "Profile"].map(item => (
            <button onClick={() => setPage(item)}>{item}</button>
          ))}
          <button onClick={() => setPage("Login")}>Login</button>
          <button className="signup" onClick={() => setPage("Signup")}>Sign Up</button>
        </div>
      </nav>

      {page === "Home" && (
        <>
          <section className="hero">
            <div>
              <p>LEARN • PRACTISE • GET CERTIFIED</p>
              <h1>Level up your skills beyond the classroom</h1>
              <p>Free and paid online courses made for college students.</p>
              <button onClick={() => setPage("Courses")}>Explore Courses</button>
              <button onClick={() => setPage("Signup")}>Join for free</button>
            </div>
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800" alt="Students learning" />
          </section>
          <h2 className="heading">Why Choose SkillUP?</h2>
          <section className="features">
            <article>📚<h3>Expert Courses</h3><p>Learn useful skills from structured courses.</p></article>
            <article>🎯<h3>Learn at Your Pace</h3><p>Study anytime, anywhere.</p></article>
            <article>🏆<h3>Get Certified</h3><p>Earn certificates after completing courses.</p></article>
          </section>
          <h2 className="heading">Popular Courses</h2>
          <CourseCards courses={courses} openCourse={openCourse} />
        </>
      )}

      {page === "Courses" && <>
        <h1 className="heading">Explore Courses</h1>
        <CourseCards courses={courses} openCourse={openCourse} />
      </>}

      {page === "Details" && (
        <section className="details">
          <img src={selected.image} alt={selected.name} />
          <h1>{selected.name}</h1>
          <p>Duration: {selected.duration} | Beginner Level | Online Self-paced</p>
          <h3>About this course</h3>
          <p>Learn important concepts and practical skills through this beginner-friendly course.</p>
          <h3>What you will learn</h3>
          <p>Fundamentals, practical knowledge and useful skills.</p>
          <h2>{selected.price}</h2>
          <button onClick={() => setPage("Signup")}>Enroll Now</button>
          <button onClick={() => setPage("Courses")}>Back to Courses</button>
        </section>
      )}

      {page === "Login" && <section className="form">
        <h1>Welcome Back!</h1>
        <input placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button onClick={() => setPage("My Learning")}>Login</button>
      </section>}

      {page === "Signup" && <section className="form">
        <h1>Create Account</h1>
        <input placeholder="Full Name" />
        <input placeholder="Email" />
        <input placeholder="College Name" />
        <input type="password" placeholder="Password" />
        <button onClick={() => setPage("Login")}>Sign Up</button>
      </section>}

      {page === "My Learning" && <>
        <h1 className="heading">My Learning</h1>
        <section className="stats"><article>3 Enrolled</article><article>1 Completed</article><article>1 Certificate</article></section>
        <CourseCards courses={courses.slice(0, 3)} openCourse={openCourse} />
      </>}

      {page === "Certificate" && <section className="certificate">
        <h1>🏆 Certificate of Completion</h1>
        <p>This certificate is awarded to</p>
        <h2>Student Name</h2>
        <p>For successfully completing Python Basics</p>
        <button onClick={() => window.print()}>Print Certificate</button>
      </section>}

      {page === "Profile" && <section className="form">
        <h1>My Profile</h1>
        <p>Student Name</p><p>student@example.com</p>
        <button onClick={() => setPage("My Learning")}>My Learning</button>
        <button onClick={() => setPage("Certificate")}>My Certificate</button>
        <button onClick={() => setPage("Settings")}>Settings</button>
      </section>}

      {page === "Settings" && <section className="form">
        <h1>Settings</h1>
        <label><input type="checkbox" /> Email Notifications</label>
        <label><input type="checkbox" /> Course Reminders</label>
        <button onClick={() => setPage("Profile")}>Save</button>
      </section>}

      <footer>© 2026 SkillUP | Learn • Practise • Get Certified</footer>
    </div>
  );
}

function CourseCards({ courses, openCourse }) {
  return <section className="course-grid">
    {courses.map((course) => (
      <article className="course-card" key={course.name}>
        <img src={course.image} alt={course.name} />
        <div className="card-content">
          <h3>{course.name}</h3>
          <p>{course.duration} • Beginner</p>
          <h3>{course.price}</h3>
          <button onClick={() => openCourse(course)}>View Course</button>
        </div>
      </article>
    ))}
  </section>;
}

export default App;