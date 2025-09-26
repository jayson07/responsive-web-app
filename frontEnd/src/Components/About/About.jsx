import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

export const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img src={play_icon} alt="" className="play-icon" onClick={() => {setPlayState(true)}} />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>
          Nurturing Tomorrow's Leaders Today
        </h2>
        <p>
          Embrak on a transformative educational journey with our university's comprehensive education  programs. Our cuttin-edge curriculum is designed to empower students with the knowledge, skills, and experience needed to excel in the dynamic field of education.
        </p>
        <p>
          With focus on innovation hands-on learning, and personalized mentorship, our programs prepare aspiring educators to make a meaningful impact in classrooms, schools, and communities.
        </p>
        <p>
          Whether you aspire to become a teacher, administrator, counselor, or educational leader, our diverse range of programs offers the perfect pathway ot achieve your gouls and unlock your full potential in shiping the future of education.
        </p>
      </div>
    </div>
  );
}