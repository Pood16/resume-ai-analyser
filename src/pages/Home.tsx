import {resumes} from "../constants";
import ResumeCard from "../components/ResumeCard.tsx";


const Home = () => {
    return (
        <section className="main-section">
            <div className="page-heading">
                <h1>Track your Applications & Resume Ratings</h1>
                <h2>Review your submissions and check AI-powered feedback</h2>
            </div>
            {
                resumes.length > 0 && (
                    <div className="resumes-section">
                        {
                            resumes.map((resume) => (
                                <ResumeCard resume={resume} key={resume.id} />
                            ))
                        }
                    </div>
                )
            }
        </section>
    )
}


export default Home;